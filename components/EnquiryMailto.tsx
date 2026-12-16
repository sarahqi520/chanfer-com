"use client";

import { useRef, useState, type FormEvent } from "react";
import { GROUP } from "@/lib/data";
import { fill, withoutArrow, type Dictionary, type Locale } from "@/lib/i18n";

type Scope = "" | "single-machine" | "full-line";
type Fields = {
  product: string;
  targetOutput: string;
  market: string;
  scope: Scope;
  note: string;
};
type Status = "idle" | "sending" | "sent" | "fallback";
type FieldErrors = { product?: string; targetOutput?: string };

type Props = { locale: Locale; ui: Dictionary["ui"]["enquiry"] };

const initialFields: Fields = { product: "", targetOutput: "", market: "", scope: "", note: "" };

// Contract codes from site-spec.md §5. They stay in data attributes / messages,
// while the visible copy remains human-readable.
const E_REQUIRED_EMPTY = "E-REQUIRED-EMPTY";
const E_MAILTO_NOHANDLER = "E-MAILTO-NOHANDLER";

export default function EnquiryMailto({ locale, ui }: Props) {
  void locale; // locale is part of the component contract; all visible copy comes from ui.
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const productRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (key === "product" || key === "targetOutput") {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status !== "idle") setStatus("idle");
    setCopied(false);
  }

  function buildMailto(): string {
    const product = fields.product.trim();
    const targetOutput = fields.targetOutput.trim();
    const market = fields.market.trim();
    // Subject and body keys stay in English so the receiving team can parse them.
    const scopeLabel =
      fields.scope === "single-machine"
        ? "Single machine"
        : fields.scope === "full-line"
          ? "Full line"
          : "Not specified";
    const subject = `Enquiry — ${product} — ${market || "Market not specified"}`;
    const body = [
      `Product: ${product}`,
      `Target output: ${targetOutput}`,
      `Market: ${market || "Not specified"}`,
      `Scope: ${scopeLabel}`,
      fields.note.trim() ? `Note: ${fields.note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${GROUP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!fields.product.trim()) nextErrors.product = ui.errors.product;
    if (!fields.targetOutput.trim()) nextErrors.targetOutput = ui.errors.output;
    setErrors(nextErrors);
    if (nextErrors.product || nextErrors.targetOutput) {
      setStatus("idle");
      if (nextErrors.product) productRef.current?.focus();
      else outputRef.current?.focus();
      return;
    }

    setStatus("sending");
    const hadFocus = document.hasFocus();
    window.location.href = buildMailto();
    // A mail handler takes focus away from the page. If focus never left,
    // assume no handler is installed and offer the copy-to-clipboard fallback.
    window.setTimeout(() => {
      if (document.hasFocus() && hadFocus) setStatus("fallback");
      else setStatus("sent");
    }, 1200);
  }

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(GROUP.email);
      } else {
        const input = document.createElement("textarea");
        input.value = GROUP.email;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="enquiry-card">
      <div className="enquiry-card__head">
        <span className="kicker">{ui.kicker}</span>
        <h2>{ui.h2}</h2>
        <p className="cn">{ui.cn}</p>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="enquiry-field">
          <label htmlFor="enq-product">
            {ui.labels.product} <span className="req" aria-hidden="true">{ui.required}</span>
          </label>
          <input
            id="enq-product"
            ref={productRef}
            name="product"
            type="text"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.product)}
            aria-describedby={errors.product ? "enq-product-error" : undefined}
            placeholder={ui.placeholders.product}
            value={fields.product}
            onChange={(e) => set("product", e.target.value)}
            className={errors.product ? "has-error" : ""}
          />
          {errors.product && (
            <p className="field-error" id="enq-product-error" data-error-code={E_REQUIRED_EMPTY} role="alert">
              <span aria-hidden="true">⚠</span> {errors.product}
            </p>
          )}
        </div>

        <div className="enquiry-field">
          <label htmlFor="enq-output">
            {ui.labels.output} <span className="req" aria-hidden="true">{ui.required}</span>
          </label>
          <input
            id="enq-output"
            ref={outputRef}
            name="targetOutput"
            type="text"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.targetOutput)}
            aria-describedby={errors.targetOutput ? "enq-output-error" : undefined}
            placeholder={ui.placeholders.output}
            value={fields.targetOutput}
            onChange={(e) => set("targetOutput", e.target.value)}
            className={errors.targetOutput ? "has-error" : ""}
          />
          {errors.targetOutput && (
            <p className="field-error" id="enq-output-error" data-error-code={E_REQUIRED_EMPTY} role="alert">
              <span aria-hidden="true">⚠</span> {errors.targetOutput}
            </p>
          )}
        </div>

        <div className="enquiry-field">
          <label htmlFor="enq-market">
            {ui.labels.market} <span className="optional">{ui.optional}</span>
          </label>
          <input
            id="enq-market"
            name="market"
            type="text"
            placeholder={ui.placeholders.market}
            value={fields.market}
            onChange={(e) => set("market", e.target.value)}
          />
        </div>

        <div className="enquiry-field">
          <label htmlFor="enq-scope">
            {ui.labels.scope} <span className="optional">{ui.optional}</span>
          </label>
          <select
            id="enq-scope"
            name="scope"
            value={fields.scope}
            onChange={(e) => set("scope", e.target.value as Scope)}
          >
            <option value="">{ui.placeholders.scope}</option>
            <option value="single-machine">{ui.options.singleMachine}</option>
            <option value="full-line">{ui.options.fullLine}</option>
          </select>
        </div>

        <div className="enquiry-field enquiry-field--full">
          <label htmlFor="enq-note">
            {ui.labels.note} <span className="optional">{ui.optional}</span>
          </label>
          <textarea
            id="enq-note"
            name="note"
            placeholder={ui.placeholders.note}
            value={fields.note}
            onChange={(e) => set("note", e.target.value)}
          />
        </div>

        <div className="enquiry-submit">
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? ui.sending : withoutArrow(ui.submit)}
            <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </form>

      {status === "sent" && (
        <p className="form-alert form-alert--success" role="status">
          <span aria-hidden="true">✓</span> {ui.status.sent}
        </p>
      )}
      {status === "fallback" && (
        <div className="form-alert form-alert--warning" role="status" data-error-code={E_MAILTO_NOHANDLER}>
          <span aria-hidden="true">⚠</span>
          <div>
            <p>{ui.status.fallback}</p>
            <div className="fallback-actions">
              <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                {copied ? ui.fallback.copied : fill(ui.fallback.copyEmail, { email: GROUP.email })}
              </button>
              <a className="btn btn-ghost" href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
              <a
                className="btn btn-ghost"
                href="https://wa.me/8618718916678"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fill(ui.aria.whatsapp, { whatsapp: GROUP.whatsapp })}
              >
                WhatsApp {GROUP.whatsapp}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
