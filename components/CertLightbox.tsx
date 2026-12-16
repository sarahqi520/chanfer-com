"use client";

import { useEffect, useRef } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

type Props = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

type ComponentProps = { locale: Locale; ui: Dictionary["ui"]["lightbox"] };

// Native <dialog> lightbox. One instance per page; the trigger button carries
// data-cert-lightbox and is referenced via the shared module-level opener so any
// certificate card can open the single dialog instance.
export default function CertLightbox({ locale, ui }: ComponentProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLElement>(null);
  const capRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const dlg: HTMLDialogElement = dialog;
    const closeBtn = dlg.querySelector<HTMLButtonElement>(".cert-lightbox__close");

    function open(detail: Props, trigger: HTMLButtonElement) {
      triggerRef.current = trigger;
      if (imgRef.current) {
        imgRef.current.src = detail.src;
        imgRef.current.alt = detail.alt;
      }
      if (titleRef.current) titleRef.current.textContent = detail.title;
      if (capRef.current) {
        // English captions are "English title · 中文副标题": strip the repeated
        // English prefix. Chinese captions are already pure Chinese — keep them.
        const prefix = detail.title + " · ";
        capRef.current.textContent =
          locale === "en" && detail.caption.startsWith(prefix)
            ? detail.caption.slice(prefix.length)
            : detail.caption;
      }
      dlg.showModal();
      // 锁背景滚动：showModal 使背景 inert 但不阻止 wheel/scroll，
      // 不锁会导致背景在放大查看时滚动、与 dialog 视觉堆叠。
      // 必须同时锁 body 与 documentElement——多数浏览器滚动实际发生在 html 上，
      // 只锁 body 时真实滚轮仍能滚动背景（CDP Input.dispatchMouseEvent 实测证实）。
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      // focus moves into the dialog: native showModal traps focus & makes bg inert
      closeBtn?.focus();
    }

    function onClick(e: MouseEvent) {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-cert-lightbox]");
      if (!btn) return;
      e.preventDefault();
      try {
        const detail: Props = {
          src: btn.dataset.certSrc || "",
          alt: btn.dataset.certAlt || "",
          title: btn.dataset.certTitle || "",
          caption: btn.dataset.certCaption || "",
        };
        open(detail, btn);
      } catch {
        // <dialog> unsupported: fall back to opening the raw image in a new tab
        window.open(btn.dataset.certSrc || "", "_blank", "noopener,noreferrer");
      }
    }

    // Escape is native (do NOT preventDefault). 'close' fires for Escape, the
    // close button and programmatic close alike — always restore focus here.
    function onClose() {
      // 恢复背景滚动（与 open() 里的 overflow:hidden 配对）
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      triggerRef.current?.focus();
    }
    function onBackdrop(e: MouseEvent) {
      if (e.target === dlg) dlg.close();
    }

    document.addEventListener("click", onClick);
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("click", onBackdrop);
    return () => {
      document.removeEventListener("click", onClick);
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onBackdrop);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [locale]);

  return (
    <dialog ref={dialogRef} className="cert-lightbox" aria-label={ui.dialogLabel}>
      <div className="cert-lightbox__inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgRef} src="" alt="" />
      </div>
      <div className="cert-lightbox__bar">
        <div>
          <strong ref={titleRef}></strong>
          <span ref={capRef}></span>
        </div>
        <button
          type="button"
          className="cert-lightbox__close"
          aria-label={ui.close}
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
      </div>
    </dialog>
  );
}
