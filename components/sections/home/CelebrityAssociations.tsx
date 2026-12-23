import Image from "next/image";
import { Container } from "@/components/layout/Container";

type Props = { eyebrow: string; title: [string, string]; image: string; names: string[] };

/** Figma: Frame 1618872871 (1910:7336) — heading, group portrait, black names ticker. */
export function CelebrityAssociations({ eyebrow, title, image, names }: Props) {
  const ticker = [...names, ...names];
  return (
    <section aria-labelledby="celebs-title" className="flex flex-col gap-14 pt-16 lg:pt-32">
      <Container className="flex flex-col items-center gap-6 text-center md:gap-8">
        <p className="type-eyebrow">{eyebrow}</p>
        <h2 id="celebs-title" className="type-h2-lg text-text">
          {title[0]}
          <br />
          {title[1]}
        </h2>
      </Container>

      <div>
        <div className="relative aspect-[1440/636] w-full overflow-hidden bg-black">
          {/* Figma frames the portrait wider than the section (left -9.13%, right -4.34%) so the cut-out lines up. */}
          <div className="absolute top-[48.27%] right-[-4.34%] left-[-9.13%] aspect-[1634/702] -translate-y-1/2">
            <Image src={image} alt={`Gera’s associates: ${names.slice(0, 5).join(", ")} and others`} fill sizes="115vw" className="object-cover object-bottom" />
          </div>
          {/* Cut-out of the second portrait layered on top, as in the Figma file. */}
          <div className="absolute top-[18%] left-[20.14%] aspect-[310/521] w-[21.53%]">
            <Image src="/images/home/celebrities-overlay.png" alt="" fill sizes="22vw" />
          </div>
        </div>
        <div className="overflow-hidden bg-black py-8" aria-label="Associations">
          <ul className="marquee items-center [--marquee-duration:45s]">
            {ticker.map((name, i) => (
              <li key={i} aria-hidden={i >= names.length} className="flex shrink-0 items-center">
                <span className="px-6 font-[family-name:var(--font-canela)] text-[24px] leading-8 font-light tracking-[0.02em] whitespace-nowrap text-white capitalize">{name}</span>
                <span aria-hidden className="h-8 w-px bg-white/60" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
