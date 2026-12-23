"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { isValidEmail, isValidIndianPhone, submitLead } from "@/lib/leads";

type Errors = Partial<Record<"name" | "phone" | "email" | "report" | "consent", string>>;

const field =
  "w-full border-b-[0.5px] border-white bg-transparent px-6 py-3 text-[18px] leading-[26px] text-white placeholder:text-white focus:border-white focus:outline-none focus-visible:bg-white/5";

/** Figma: Fold 7 "Get the Full Report" (1910:3781). Posts a report_download lead to the CMS. */
export function ReportDownloadForm({ reports }: { reports: string[] }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<{ state: "idle" | "sending" | "done" | "error"; message?: string }>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (value("name").length < 2) next.name = "Please enter your full name.";
    if (!isValidIndianPhone(value("phone"))) next.phone = "Please enter a valid 10-digit mobile number.";
    if (!isValidEmail(value("email"))) next.email = "Please enter a valid email address.";
    if (!value("report")) next.report = "Please choose a report.";
    if (data.get("consent") !== "on") next.consent = "Please agree to be contacted so we can send the report.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus({ state: "sending" });
    const res = await submitLead(
      "report_download",
      { name: value("name"), phone: value("phone"), email: value("email"), report: value("report"), website: value("website") },
      true,
    );
    if (res.ok) {
      form.reset();
      setStatus({ state: "done", message: "Thank you. We have received your request and will share the report with you shortly." });
    } else {
      setStatus({ state: "error", message: res.message });
    }
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`rf-${k}-error`} className="mt-2 px-6 text-[14px] leading-5 text-[#ffb27a]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `rf-${k}-error` : undefined });

  return (
    <section id="get-report" data-anchor className="px-4 sm:px-8 xl:px-16">
      <div className="mx-auto flex max-w-[1228px] flex-col items-center gap-9 bg-ink px-6 py-16 md:p-[100px]">
        <h2 className="type-h2 text-center text-white [text-shadow:0_4px_4px_rgba(0,0,0,0.25)]">Get the Full Report</h2>

        {status.state === "done" ? (
          <p role="status" className="max-w-[640px] text-center text-[18px] leading-[26px] text-white">
            {status.message}
          </p>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex w-full flex-col items-center gap-16">
            <div className="flex w-full flex-col gap-12">
              <div className="grid gap-12 md:grid-cols-2 md:gap-8">
                <div>
                  <label htmlFor="rf-name" className="sr-only">Full name</label>
                  <input id="rf-name" name="name" autoComplete="name" placeholder="Enter Full Name" className={field} {...aria("name")} />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="rf-phone" className="sr-only">Phone number</label>
                  <input id="rf-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone Number" className={field} {...aria("phone")} />
                  {err("phone")}
                </div>
                <div>
                  <label htmlFor="rf-email" className="sr-only">Email address</label>
                  <input id="rf-email" name="email" type="email" autoComplete="email" placeholder="Email Address" className={field} {...aria("email")} />
                  {err("email")}
                </div>
                <div>
                  <label htmlFor="rf-report" className="sr-only">Report to download</label>
                  <div className="relative">
                    <select id="rf-report" name="report" defaultValue="" className={`${field} cursor-pointer appearance-none pr-12`} {...aria("report")}>
                      <option value="" disabled className="text-ink">Select Report to Download</option>
                      {reports.map((r) => (
                        <option key={r} value={r} className="text-ink">{r}</option>
                      ))}
                    </select>
                    <Image src="/images/icons/chevron-right-white.svg" alt="" width={20} height={20} className="pointer-events-none absolute top-1/2 right-6 -translate-y-1/2 rotate-90" />
                  </div>
                  {err("report")}
                </div>
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div className="flex flex-col items-center">
                <label className="flex cursor-pointer items-start gap-4 text-[14px] leading-[26px] text-white/80 md:items-center">
                  <input type="checkbox" name="consent" className="mt-[6px] size-[14px] shrink-0 cursor-pointer rounded-[2px] border border-[#d5d8d5] accent-white md:mt-0" {...aria("consent")} />
                  I agree to be contacted by Gera Developments regarding my enquiry.
                </label>
                {err("consent")}
              </div>
            </div>
            <Button type="submit" tone="light" disabled={status.state === "sending"}>
              {status.state === "sending" ? "Sending…" : "Download Report Now"}
            </Button>
            {status.state === "error" ? (
              <p role="alert" className="-mt-10 text-center text-[14px] leading-5 text-[#ffb27a]">
                {status.message}
              </p>
            ) : null}
          </form>
        )}
      </div>
    </section>
  );
}
