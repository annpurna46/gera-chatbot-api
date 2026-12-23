"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav, site } from "@/lib/site";

const featured = [
  { title: "THE CROWN AT GERA'S ISLE ROYALE", image: "/images/report/nav-project-isle-royale.png", href: "/projects/residential" },
  { title: "GREENSVILLE SKYVILLAS RESIDENCES", image: "/images/report/nav-project-greensville.png", href: "/projects/residential" },
];

function IconLink({ href, label, icon }: { href: string; label: string; icon: string }) {
  const external = href.startsWith("http");
  return (
    <a href={href} aria-label={label} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="block size-8 transition-opacity hover:opacity-75">
      <Image src={icon} alt="" width={32} height={32} />
    </a>
  );
}

/**
 * Fixed blue rail on the left (desktop) / top bar (mobile), with the full-screen menu overlay.
 * Figma: nav "closed filled" (1608:3058) and its open state.
 */
export function SideRail() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("Projects");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const menuButton = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      aria-controls="site-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className="block size-8 transition-opacity hover:opacity-75"
    >
      <Image src="/images/icons/menu.svg" alt="" width={32} height={32} />
    </button>
  );

  return (
    <>
      {/* Desktop rail */}
      <header className="fixed inset-y-0 left-0 z-50 hidden w-[var(--rail-width)] flex-col items-center justify-between bg-rail py-9 lg:flex">
        <div className="flex flex-col gap-8">
          {menuButton}
          <Link href="/search" aria-label="Search" className="block size-8 transition-opacity hover:opacity-75">
            <Image src="/images/icons/search.svg" alt="" width={32} height={32} />
          </Link>
        </div>
        <Link href="/" aria-label="Gera Developments home">
          <Image src="/images/brand/gera-mark.svg" alt="Gera" width={54} height={42} priority />
        </Link>
        <div className="flex flex-col gap-8">
          <IconLink href={site.whatsappHref} label="WhatsApp" icon="/images/icons/whatsapp.svg" />
          <IconLink href={site.callHref} label="Call" icon="/images/icons/phone.svg" />
        </div>
      </header>

      {/* Mobile bar */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between bg-rail px-4 lg:hidden">
        {menuButton}
        <Link href="/" aria-label="Gera Developments home">
          <Image src="/images/brand/gera-mark.svg" alt="Gera" width={41} height={32} priority />
        </Link>
        <div className="flex gap-4">
          <IconLink href={site.whatsappHref} label="WhatsApp" icon="/images/icons/whatsapp.svg" />
          <IconLink href={site.callHref} label="Call" icon="/images/icons/phone.svg" />
        </div>
      </header>

      {/* Menu overlay */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 top-16 z-40 flex transition-opacity duration-300 lg:top-0 lg:left-[var(--rail-width)] ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      >
        <nav className="flex w-full flex-col justify-center overflow-y-auto bg-ink px-8 py-10 lg:w-[468px] lg:shrink-0 lg:pl-[85px]">
          <ul className="flex flex-col gap-7">
            {mainNav.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setExpanded((v) => (v === item.label ? null : item.label))}
                      aria-expanded={expanded === item.label}
                      className="flex items-center gap-3 text-[20px] leading-7 text-white hover:text-white/80"
                    >
                      {item.label}
                      <Image src="/images/icons/caret-white.svg" alt="" width={24} height={24} className={`transition-transform ${expanded === item.label ? "rotate-180" : ""}`} />
                    </button>
                    {expanded === item.label ? (
                      <ul className="mt-3 flex flex-col gap-2 pl-4">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={() => setOpen(false)} className="text-[16px] leading-6 text-white/70 hover:text-white">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </>
                ) : (
                  <Link href={item.href} onClick={() => setOpen(false)} className="text-[20px] leading-7 text-white hover:text-white/80">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden flex-1 items-center gap-8 overflow-hidden bg-white pl-12 lg:flex">
          {featured.map((p) => (
            <Link key={p.title} href={p.href} onClick={() => setOpen(false)} className="group flex w-[340px] shrink-0 flex-col gap-2">
              <span className="relative block h-[594px] overflow-hidden">
                <Image src={p.image} alt={p.title} fill sizes="340px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="text-[20px] leading-7 font-medium text-text/80">{p.title}</span>
            </Link>
          ))}
        </div>
        <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="hidden w-0 lg:block" tabIndex={-1} />
      </div>
    </>
  );
}
