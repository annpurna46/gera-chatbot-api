import Image from "next/image";
import Link from "next/link";

/** Figma: Contact Us banner (1530:1773) — full-bleed house photo with a blue panel. Whole banner links to contact. */
export function HomeCta({ title, image, href }: { title: [string, string]; image: string; href: string }) {
  return (
    <section aria-label="Contact Gera">
      <Link href={href} className="group relative flex h-[420px] items-center justify-center overflow-hidden px-4 md:h-[560px] lg:h-[700px]">
        <Image src={image} alt="" fill sizes="100vw" className="object-cover object-[50%_45%] transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="relative flex w-full max-w-[1000px] items-center justify-center bg-[#025484] px-6 py-14 transition-colors group-hover:bg-[#014a75] md:min-h-[258px]">
          <span className="text-center font-[family-name:var(--font-futura)] text-[32px] leading-[1.2] font-light tracking-[0.02em] text-white capitalize [text-shadow:0_4px_4px_rgba(0,0,0,0.25)] md:text-[56px] md:leading-[64px]">
            {title[0]}
            <br />
            {title[1]}
          </span>
        </span>
      </Link>
    </section>
  );
}
