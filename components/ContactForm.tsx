"use client";

import { useState } from "react";
import { site } from "@/lib/content";
import { t } from "@/lib/labels";

/** No backend: demo explains itself; with formAction it posts there; otherwise it opens a mail. */
export function ContactForm() {
  const c = site.contact;
  const [msg, setMsg] = useState("");
  return (
    <form
      className="bg-surface rounded-brand space-y-5 p-6 md:p-10"
      action={!site.demo && c.formAction ? c.formAction : undefined}
      method="post"
      onSubmit={(e) => {
        if (site.demo) {
          e.preventDefault();
          setMsg(c.demoMessage);
          return;
        }
        if (!c.formAction) {
          e.preventDefault();
          const d = new FormData(e.currentTarget);
          const body = `${String(d.get("message") ?? "")}\n\n${String(d.get("name") ?? "")} <${String(d.get("email") ?? "")}>`;
          window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(`Message from ${String(d.get("name") ?? "")}`)}&body=${encodeURIComponent(body)}`;
        }
      }}
    >
      <div>
        <label htmlFor="cf-name" className="mb-2 block text-sm font-medium">
          {t("name")}
        </label>
        <input id="cf-name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="cf-email" className="mb-2 block text-sm font-medium">
          {t("email")}
        </label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor="cf-message" className="mb-2 block text-sm font-medium">
          {t("message")}
        </label>
        <textarea id="cf-message" name="message" required rows={6} className="field resize-y" />
      </div>
      <button type="submit" className="btn btn-primary w-full sm:w-auto">
        {t("sendMessage")}
      </button>
      <p role="status" className="min-h-6 text-sm leading-relaxed">
        {msg}
      </p>
    </form>
  );
}
