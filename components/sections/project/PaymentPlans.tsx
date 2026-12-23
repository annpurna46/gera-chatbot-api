"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrowed } from "@/components/ui/SplitHeading";
import type { ProjectDetail } from "@/lib/content/projects";

type Props = ProjectDetail["payment"] & { slug: string };

const tabWidths = ["sm:w-[250px]", "sm:w-[210px]", "sm:w-[190px]"];

/**
 * Figma: Payment Plans (2780:15399). Blue tab bar (plan + unit picker), the milestone
 * schedule with cumulative bars, and the plan summary card. Plans without a schedule
 * yet are listed but not selectable.
 */
export function PaymentPlans({ slug, eyebrow, title, plans, units, card, disclaimer }: Props) {
  const [plan, setPlan] = useState(Math.max(0, plans.findIndex((p) => p.rows?.length)));
  const [unit, setUnit] = useState(units[0]);
  const rows = plans[plan].rows ?? [];

  return (
    <section aria-labelledby="payment-title" className="py-16 lg:py-32">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <Eyebrowed
          id="payment-title"
          eyebrow={eyebrow}
          title={
            <>
              {title[0]}
              <br />
              {title[1]}
            </>
          }
        />

        <div className="flex flex-col gap-6 bg-brand px-6 py-6 md:h-[110px] md:flex-row md:items-center md:justify-between md:px-14 md:py-0">
          <div role="tablist" aria-label="Payment plan" className="no-scrollbar flex overflow-x-auto border-b border-white/30 md:mt-auto md:mb-[30px] md:w-[650px]">
            {plans.map((p, i) => {
              const on = i === plan;
              const ok = Boolean(p.rows?.length);
              return (
                <button
                  key={p.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-disabled={!ok}
                  onClick={() => ok && setPlan(i)}
                  className={`t-l -mb-px shrink-0 border-b-2 px-4 pb-[11px] text-center whitespace-nowrap ${tabWidths[i] ?? ""} ${on ? "border-white text-white" : "border-transparent text-white/70"} ${ok && !on ? "hover:text-white" : ""} ${ok ? "" : "cursor-default"}`}
                >
                  {p.name}
                </button>
              );
            })}
          </div>
          <label className="relative block w-[240px] shrink-0">
            <span className="sr-only">Unit type</span>
            <select value={unit} onChange={(e) => setUnit(e.target.value)} className="t-l h-[50px] w-full cursor-pointer appearance-none border border-white bg-transparent px-[15px] text-white focus:outline-none">
              {units.map((u) => (
                <option key={u} value={u} className="text-ink">{u}</option>
              ))}
            </select>
            <Image src="/images/icons/v2/chevron-down-thin-white.svg" alt="" width={12} height={6} className="pointer-events-none absolute top-1/2 right-[21px] -translate-y-1/2" />
          </label>
        </div>

        <div className="flex flex-col gap-12 lg:flex-row lg:items-start">
          <div className="flex flex-col gap-8 lg:w-[764px] lg:shrink-0">
            <table className="w-full border-collapse text-left sm:table-fixed">
              <caption className="sr-only">{`${plans[plan].name}, ${unit}`}</caption>
              {/* Figma columns: number 56, milestone, 100px bar starting at x=576, amount right-aligned to 764. */}
              <colgroup>
                <col className="w-10 sm:w-14" />
                <col />
                <col className="w-0 sm:w-[100px]" />
                <col className="w-[88px]" />
              </colgroup>
              <thead>
                <tr className="t-l border-b border-text text-[#383838]">
                  <th scope="col" colSpan={2} className="pt-3 pb-[17px] font-medium">Construction Milestone</th>
                  <th scope="col" colSpan={2} className="pt-3 pb-[17px] text-right font-medium whitespace-nowrap">Amount Payable</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.milestone} className="h-20 border-b border-[#e5e5e5]">
                    <td className="t-l w-10 align-middle text-accent sm:w-14">{String(i + 1).padStart(2, "0")}</td>
                    <td className="py-3 align-middle">
                      <p className="t-xl text-text">{r.milestone}</p>
                      <p className="t-s text-[#383838]/70">Cumulative {r.cumulative}%</p>
                    </td>
                    <td className="hidden w-[100px] align-middle sm:table-cell">
                      <span className="block h-1 w-[100px] bg-[#e5e5e5]" aria-hidden>
                        <span className="block h-1 bg-accent" style={{ width: `${r.cumulative}%` }} />
                      </span>
                    </td>
                    <td className="t-h4s w-[88px] text-right align-middle text-text">{r.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="t-s text-[#383838]/70">{disclaimer}</p>
          </div>

          <aside className="flex flex-col rounded-[8px] bg-ice p-6 sm:p-10 lg:h-[696px] lg:w-[414px] lg:shrink-0">
            <p className="t-l text-accent">{plans[plan].name}</p>
            <h3 className="t-h4s mt-6 text-text">
              {card.title[0]}
              <br />
              {card.title[1]}
            </h3>
            <p className="mt-5 font-sans text-[16px] leading-6 text-body">{card.body}</p>
            <ul className="t-l mt-10 flex flex-col gap-[22px] text-text">
              {card.points.map((p) => (
                <li key={p} className="flex items-center gap-4">
                  <span aria-hidden className="size-[10px] shrink-0 bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <hr className="mt-[46px] border-[#c8d7e1]" />
            <dl className="mt-6 grid grid-cols-[176px_1fr]">
              <div className="flex flex-col gap-0.5">
                <dt className="font-sans text-[14px] leading-5 text-[#757575]">Configurations</dt>
                <dd className="t-xl text-text">{card.configurations}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-sans text-[14px] leading-5 text-[#757575]">Possession</dt>
                <dd className="t-xl text-text">{card.possession}</dd>
              </div>
            </dl>
            <ButtonLink href={`/contact-us?project=${slug}&intent=payment-schedule`} className="mt-[50px] w-full">
              View Payment Schedule
            </ButtonLink>
          </aside>
        </div>
      </Container>
    </section>
  );
}
