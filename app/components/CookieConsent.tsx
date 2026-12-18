"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const consentCookieName = "ezpdfly_cookie_consent";

function hasConsentChoice() {
  return document.cookie
    .split(";")
    .some((cookie) => cookie.trim().startsWith(`${consentCookieName}=`));
}

function saveConsentChoice(choice: "accepted" | "rejected") {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${consentCookieName}=${choice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setVisible(!hasConsentChoice());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function choose(choice: "accepted" | "rejected") {
    saveConsentChoice(choice);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[100] px-3 pb-3 sm:px-5 sm:pb-5"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-2xl border border-slate-700/80 bg-slate-950 px-5 py-4 text-white shadow-2xl shadow-slate-950/30 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold">We use cookies</p>
          <p className="mt-1 text-sm leading-5 text-slate-300">
            We use essential browser storage to remember your consent and
            language preference. Optional tools may use their own cookies.
            Read our{" "}
            <Link
              href="/privacy-notice"
              className="font-semibold text-orange-300 underline decoration-orange-300/60 underline-offset-2 hover:text-orange-200"
            >
              Privacy Notice
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="min-h-11 flex-1 rounded-lg border border-slate-600 px-4 text-sm font-bold text-slate-200 transition hover:border-slate-400 hover:bg-slate-900 sm:flex-none"
          >
            Reject optional
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="min-h-11 flex-1 rounded-lg bg-orange-500 px-4 text-sm font-bold text-white transition hover:bg-orange-400 sm:flex-none"
          >
            Accept all
          </button>
        </div>
      </div>
    </aside>
  );
}
