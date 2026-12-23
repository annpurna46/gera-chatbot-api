import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import type { Award } from "@/lib/content/home";

/** Figma: Awards & Accolades (1751:3255). The award source is at 0% opacity in Figma; shown on hover/focus. */
export function AwardsList({ awards }: { awards: Award[] }) {
  return (
    <section aria-labelledby="awards-title" className="py-16 lg:py-32">
      <Container className="flex flex-col gap-16 lg:gap-[100px]">
        <div className="flex flex-col gap-14">
          <h2 id="awards-title" className="text-right font-[family-name:var(--font-canela)] text-[48px] leading-[1.15] font-light tracking-[0.02em] text-text capitalize md:text-[72px] lg:text-[96px] lg:leading-[110px]">
            Awards &amp; Accolades
          </h2>
          <ol className="flex flex-col gap-12">
            {awards.map((a, i) => (
              <li key={a.title} tabIndex={0} className="group flex flex-col gap-12 outline-none">
                <hr className="border-line" />
                <div className="grid grid-cols-[72px_1fr] items-center gap-4 md:grid-cols-[1fr_404px_250px] md:gap-16">
                  <span aria-hidden className="font-[family-name:var(--font-canela)] text-[44px] leading-[1.5] font-light text-[#010101]/20 md:text-[64px] md:leading-[100px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[22px] leading-8 font-medium text-text md:text-[32px] md:leading-[38px]">{a.title}</h3>
                  <p className="col-start-2 text-[16px] leading-6 text-text transition-opacity md:col-start-auto md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                    {a.source}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ButtonLink href="/about-us#awards" className="w-[227px] self-center lg:mr-[513px] lg:self-end">
          View all awards
        </ButtonLink>
      </Container>
    </section>
  );
}
