"use client";

import { useState } from "react";
import { site } from "@/lib/content";
import { t } from "@/lib/labels";

type N = NonNullable<typeof site.home.newsletter>;

/** No backend: demo explains itself; otherwise posts to `action` or opens a mail to `mailto`. */
export function Newsletter({ n }: { n: N }) {
  const [msg, setMsg] = useState("");
  const demo = site.demo;

  return (
    <section className="bg-primary text-on-primary" aria-labelledby="newsletter-title">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 md:items-end md:py-24">
        <div>
          <h2 id="newsletter-title" className="text-4xl leading-tight md:text-5xl">
            {n.title}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed opacity-90">{n.body}</p>
        </div>
        <form
          className="w-full"
          action={!demo && n.action ? n.action : undefined}
          method="post"
          onSubmit={(e) => {
            if (demo) {
              e.preventDefault();
              setMsg(n.demoMessage);
              return;
            }
            if (!n.action && n.mailto) {
              e.preventDefault();
              const email = new FormData(e.currentTarget).get("email");
              window.location.href = `mailto:${n.mailto}?subject=${encodeURIComponent("Newsletter")}&body=${encodeURIComponent(`Please subscribe ${String(email)}`)}`;
              if (n.successMessage) setMsg(n.successMessage);
            }
          }}
        >
          <label htmlFor="newsletter-email" className="mb-2 block text-sm">
            {t("email")}
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={n.placeholder}
              className="rounded-brand border-on-primary/40 placeholder:text-on-primary/70 focus-visible:outline-on-primary min-h-12 flex-1 border bg-transparent px-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2"
            />
            <button type="submit" className="btn btn-light focus-visible:outline-on-primary">
              {n.buttonLabel}
            </button>
          </div>
          <p role="status" className="mt-4 min-h-6 text-sm">
            {msg}
          </p>
        </form>
      </div>
    </section>
  );
}
