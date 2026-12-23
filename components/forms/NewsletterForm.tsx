"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { isValidEmail, submitLead } from "@/lib/leads";

/** Footer newsletter field (Figma 1910:3573). Submitting is the consent action for newsletter email. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ status: "idle" | "sending" | "done" | "error"; message?: string }>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setState({ status: "error", message: "Please enter a valid email address." });
      return;
    }
    setState({ status: "sending" });
    const honeypot = (new FormData(e.currentTarget).get("website") as string) ?? "";
    const res = await submitLead("newsletter", { email, website: honeypot }, true);
    setState(res.ok ? { status: "done", message: "Thank you for subscribing." } : { status: "error", message: res.message });
    if (res.ok) setEmail("");
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex h-[72px] items-center justify-between rounded-[4px] border-[0.5px] border-white p-4">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="type-body-l min-w-0 flex-1 bg-transparent text-white placeholder:text-white/70 focus:outline-none"
        />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button type="submit" disabled={state.status === "sending"} aria-label="Subscribe" className="flex size-[50px] items-center justify-center transition-transform hover:translate-x-1 disabled:opacity-50">
          <Image src="/images/icons/arrow-left-white.svg" alt="" width={32} height={32} className="rotate-180" />
        </button>
      </div>
      <p className="mt-2 min-h-5 text-[14px] leading-5 text-white/80" role="status">
        {state.message ?? "By subscribing you agree to receive emails from Gera Developments. Unsubscribe any time."}
      </p>
    </form>
  );
}
