import { Container } from "@/components/layout/Container";

/** Figma: stats strip (2789:16262, Home V2). "1st" is written with a superscript, as in the design. */
export function StatsBar({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-label="Gera in numbers" className="py-10 lg:py-12">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:flex lg:justify-between">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 lg:w-[226px] lg:last:w-auto">
              <dd className="order-1 font-[family-name:var(--font-futura)] text-[44px] leading-[1.1] font-medium tracking-[0.02em] text-[#010101] md:text-[72px] md:leading-[80px]">{s.value}</dd>
              <dt className="t-xl order-2 text-text/80 lg:whitespace-nowrap">
                {s.label.split(/(1st)/).map((part, i) =>
                  part === "1st" ? (
                    <span key={i}>
                      1<sup className="text-[0.65em]">st</sup>
                    </span>
                  ) : (
                    part
                  ),
                )}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
