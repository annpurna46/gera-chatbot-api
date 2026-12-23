import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Segment } from "@/types/realty-report";

/**
 * Figma: Segment Snapshot (1910:3947) and its hover state. On hover/focus a row turns
 * into a grey card, the orange tag fades in and (where data exists) a stats box and
 * summary slide open. Rows are focusable so keyboard and touch users get the same state.
 */
export function SegmentSnapshot({ segments }: { segments: Segment[] }) {
  return (
    <section id="segment-snapshot" data-anchor className="py-16 lg:py-20">
      <Container className="flex flex-col items-center gap-14">
        <SectionHeading eyebrow="Segment Snapshot" title="How Each Price Tier Is Performing" align="center" />
        <ol className="flex w-full flex-col gap-6 border-b border-line pb-12 md:gap-8">
          {segments.map((s, i) => (
            <li
              key={s.name}
              tabIndex={0}
              className="group border-t border-line px-4 pt-8 pb-6 outline-none transition-colors duration-300 hover:rounded-[8px] hover:border-transparent hover:bg-[#f3f4f6] focus-visible:rounded-[8px] focus-visible:border-transparent focus-visible:bg-[#f3f4f6] focus-visible:ring-2 focus-visible:ring-rail md:px-12 md:pt-12 md:pb-10"
            >
              <div className="grid grid-cols-[48px_1fr] items-center gap-4 md:grid-cols-[minmax(0,374px)_1fr_auto]">
                <span aria-hidden className="font-[family-name:var(--font-canela)] text-[36px] leading-[64px] font-light text-black/20 md:text-[44px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2 text-text">
                  <h3 className="text-[24px] leading-[38px] font-medium md:text-[32px]">{s.name}</h3>
                  <p className="text-[16px] leading-6">{s.range}</p>
                </div>
                {s.tag ? (
                  <span className="col-span-2 w-fit rounded-[50px] bg-accent-bar px-[10px] py-[5px] text-[16px] leading-6 font-semibold whitespace-nowrap text-white transition-opacity duration-300 md:col-span-1 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                    {s.tag}
                  </span>
                ) : null}
              </div>

              {s.details ? (
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus:grid-rows-[1fr]">
                  <div className="min-h-0 overflow-hidden">
                    <div className="flex flex-col gap-6 pt-8 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus:opacity-100 lg:flex-row lg:items-center lg:gap-12">
                      <dl className="grid shrink-0 grid-cols-2 gap-y-5 rounded-[8px] border border-text px-4 py-4 sm:flex sm:py-5">
                        {s.details.stats.map((st, j) => (
                          <div key={st.label} className={`flex flex-col-reverse gap-2 px-2 sm:px-6 ${j > 0 ? "sm:border-l sm:border-text/40" : ""} sm:first:pl-2`}>
                            <dt className="text-[13px] leading-5 text-text">{st.label}</dt>
                            <dd className="font-[family-name:var(--font-canela)] text-[28px] leading-9 font-light whitespace-nowrap text-text md:text-[34px]">
                              {st.value}
                              {st.unit ? <span className="ml-1 font-[family-name:var(--font-futura)] text-[13px] font-medium">{st.unit}</span> : null}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="max-w-[560px] font-[family-name:var(--font-futura)] text-[16px] leading-[26px] font-light text-text md:text-[17px]">{s.details.summary}</p>
                    </div>
                  </div>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
