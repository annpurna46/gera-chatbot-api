import Image from "next/image";
import Link from "next/link";
import { footerNav, site, type NavLink } from "@/lib/site";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div className="flex flex-col gap-[30px]">
      <p className="font-[family-name:var(--font-futura)] text-[20px] leading-7 font-medium tracking-[0.02em] text-white">{title}</p>
      <ul className="type-body-l flex flex-col gap-[15px] text-line">
        {links.map((l) => (
          <li key={l.label}>
            {l.href ? (
              <Link href={l.href} className="transition-colors hover:text-white" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {l.label}
              </Link>
            ) : (
              <span>{l.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Figma: Footer (2791:17137, 04/11/26 mockups) — brand blue, content starts at the rail edge. */
export function Footer() {
  const quick = [
    { label: "Whats App", href: site.whatsappHref },
    { label: "Call", href: site.callHref },
    { label: "Email", href: site.emailHref },
    { label: "Ask Gera", href: "#ask-gera" },
  ];
  return (
    <footer className="bg-brand px-4 py-16 text-white sm:px-8 lg:py-20 lg:pr-16 lg:pl-0">
      <div className="flex flex-col gap-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <Image src="/images/brand/gera-logo.svg" alt="Gera — Let's Outdo" width={198} height={221} className="h-auto w-[140px] md:w-[198px]" />
          <div className="flex w-full max-w-[618px] flex-col gap-8">
            <p className="t-disp-body">Subscribe to our newsletter to get updates.</p>
            <NewsletterForm />
          </div>
        </div>

        <hr className="border-white/40" />

        <div className="flex flex-col gap-16 lg:flex-row lg:gap-40">
          <div className="flex flex-1 flex-col justify-between gap-10">
            <div className="flex flex-col gap-8">
              <p className="t-l max-w-[680px]">{site.address}</p>
              <ul className="type-body-l flex flex-wrap items-center">
                {quick.map((q, i) => (
                  <li key={q.label} className="flex items-center">
                    {i > 0 ? <span aria-hidden className="mx-3 h-8 w-px bg-white/60" /> : null}
                    <a href={q.href} className="transition-opacity hover:opacity-75">{q.label}</a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2" aria-label="ISO certifications">
                <Image src="/images/brand/iso-9001.svg" alt="ISO 9001:2015 certified" width={64} height={64} />
                <Image src="/images/brand/iso-14001.svg" alt="ISO 14001:2015 certified" width={64} height={64} />
                <span
                  role="img"
                  aria-label="ISO 45001:2018 certified"
                  className="block size-16 bg-white [mask-image:url(/images/brand/iso-45001-mask.png)] [mask-size:64px_64px] [mask-repeat:no-repeat]"
                />
              </div>
            </div>
            <p className="font-sans text-[16px] leading-5 text-white/60">
              ©{new Date().getFullYear()} Official Website of Gera Developments Pvt Ltd
            </p>
          </div>
          <div className="flex flex-wrap gap-x-16 gap-y-10 lg:shrink-0">
            <FooterColumn title="Useful Links" links={footerNav.useful} />
            <FooterColumn title="Policies" links={footerNav.policies} />
            <FooterColumn title="Socials" links={footerNav.socials} />
          </div>
        </div>
      </div>
    </footer>
  );
}
