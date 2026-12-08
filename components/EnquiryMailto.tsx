"use client";

import { useRef, useState, type FormEvent } from "react";
import { GROUP } from "@/lib/data";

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

const initialFields: Fields = { product: "", targetOutput: "", market: "", scope: "", note: "" };

// Contract codes from site-spec.md §5. They stay in data attributes / messages,
// while the visible copy remains human-readable.
const E_REQUIRED_EMPTY = "E-REQUIRED-EMPTY";
const E_MAILTO_NOHANDLER = "E-MAILTO-NOHANDLER";

export default function EnquiryMailto() {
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
    if (!fields.product.trim()) nextErrors.product = "Please tell us your product or packaging format.";
    if (!fields.targetOutput.trim()) nextErrors.targetOutput = "Please tell us your target output, for example bottles per hour.";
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
        <span className="kicker">Send Your Enquiry</span>
        <h2>Help us understand your project</h2>
        <p className="cn">告诉我们这些信息，回复更快</p>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
        <div className="enquiry-field">
          <label htmlFor="enq-product">
            Product <span className="req" aria-hidden="true">*</span>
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
            placeholder="e.g. shampoo bottles, 500 ml PET"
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
            Target output <span className="req" aria-hidden="true">*</span>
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
            placeholder="e.g. 6,000 bottles/hour"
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
          <label htmlFor="enq-market">Market <span className="optional">optional</span></label>
          <input
            id="enq-market"
            name="market"
            type="text"
            placeholder="e.g. Germany — CE compliance required"
            value={fields.market}
            onChange={(e) => set("market", e.target.value)}
          />
        </div>

        <div className="enquiry-field">
          <label htmlFor="enq-scope">Scope <span className="optional">optional</span></label>
          <select
            id="enq-scope"
            name="scope"
            value={fields.scope}
            onChange={(e) => set("scope", e.target.value as Scope)}
          >
            <option value="">Please select</option>
            <option value="single-machine">Single machine</option>
            <option value="full-line">Full line</option>
          </select>
        </div>

        <div className="enquiry-field enquiry-field--full">
          <label htmlFor="enq-note">Note <span className="optional">optional</span></label>
          <textarea
            id="enq-note"
            name="note"
            placeholder="Anything else we should know about your product or line?"
            value={fields.note}
            onChange={(e) => set("note", e.target.value)}
          />
        </div>

        <div className="enquiry-submit">
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? "Opening your email app…" : "Send Your Enquiry"}
            <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </form>

      {status === "sent" && (
        <p className="form-alert form-alert--success" role="status">
          <span aria-hidden="true">✓</span> Your email app should open with the enquiry pre-filled. Send it to reach our engineer.
        </p>
      )}
      {status === "fallback" && (
        <div className="form-alert form-alert--warning" role="status" data-error-code={E_MAILTO_NOHANDLER}>
          <span aria-hidden="true">⚠</span>
          <div>
            <p>No email app opened. Copy our address, or call / message us directly.</p>
            <div className="fallback-actions">
              <button type="button" className="btn btn-ghost" onClick={copyEmail}>
                {copied ? "Copied ✓" : `Copy ${GROUP.email}`}
              </button>
              <a className="btn btn-ghost" href={`tel:${GROUP.telHref}`}>{GROUP.tel}</a>
              <a
                className="btn btn-ghost"
                href="https://wa.me/8618718916678"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${GROUP.whatsapp}, opens in a new tab`}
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
