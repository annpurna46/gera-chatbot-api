"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useChat } from "@/components/chat/ChatWidget";
import { ButtonLink } from "@/components/ui/Button";

type Props = {
  title: string;
  poster: string;
  /** Hero slides behind the title. Figma shows a 01–04 pager; it renders once more than one image is supplied. */
  slides?: string[];
  brandFilmUrl: string;
  prompts: string[];
};

/** Figma: Hero (2789:15973, Home V2) — 800px brand image, "Let's Outdo.", slide pager, Ask Gera search with rotating prompts. */
export function HomeHero({ title, poster, slides = [poster], brandFilmUrl, prompts }: Props) {
  const { openChat } = useChat();
  const [query, setQuery] = useState("");
  const [prompt, setPrompt] = useState(0);
  const [slide, setSlide] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (query || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setPrompt((p) => (p + 1) % prompts.length), 3000);
    return () => window.clearInterval(id);
  }, [query, prompts.length]);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setSlide((s) => (s + 1) % slides.length), 6000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    // The banner search hands the question to the Gera assistant, which opens in a large modal.
    openChat(q);
    setQuery("");
  }

  const isVideoFile = /\.(mp4|webm)(\?|$)/i.test(brandFilmUrl);

  return (
    <section className="relative isolate flex min-h-[640px] flex-col items-center justify-center overflow-hidden px-4 py-24 text-white lg:h-[800px]">
      {slides.map((src, i) => (
        <Image key={src} src={src} alt="" fill priority={i === 0} sizes="100vw" className={`-z-20 object-cover transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />

      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="absolute top-6 right-4 flex items-center gap-2 rounded-[100px] border border-white/40 bg-white/10 px-4 py-2 text-[14px] leading-5 font-bold backdrop-blur-sm transition-colors hover:bg-white/20 lg:top-[81px] lg:right-[65px]"
      >
        Watch Brand Film
        <Image src="/images/icons/play.svg" alt="" width={18} height={18} />
      </button>

      <div className="flex flex-col items-center gap-8">
        <h1 className="t-display text-center">{title}</h1>
        <ButtonLink href="/projects" tone="light" className="w-[227px]">
          Find Your Property
        </ButtonLink>
      </div>

      <form onSubmit={onSubmit} role="search" className="absolute bottom-10 left-1/2 w-[calc(100%-32px)] max-w-[729px] -translate-x-1/2 lg:bottom-auto lg:top-[656px]">
        <label htmlFor="ask-gera" className="sr-only">Ask Gera anything</label>
        <div className="flex items-center justify-between gap-4 rounded-[50px] bg-white/40 px-6 py-4 backdrop-blur-md">
          <div className="relative min-w-0 flex-1">
            <input
              id="ask-gera"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
              className="type-body-l w-full bg-transparent text-white focus:outline-none md:text-[20px] md:leading-7"
            />
            {!query ? (
              <span aria-hidden key={prompt} className="pointer-events-none absolute inset-0 animate-[fadein_0.5s_ease] truncate font-[family-name:var(--font-futura)] text-[18px] leading-[26px] font-medium tracking-[0.02em] md:text-[20px] md:leading-7">
                {prompts[prompt]}
              </span>
            ) : null}
          </div>
          <button type="submit" aria-label="Ask" className="shrink-0 transition-transform hover:-translate-y-0.5">
            <Image src="/images/icons/arrow-up-circle.svg" alt="" width={32} height={32} />
          </button>
        </div>
      </form>

      {slides.length > 1 ? (
        <ol aria-label="Hero slides" className="absolute top-1/2 right-4 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex lg:right-[57px]">
          {slides.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setSlide(i)}
                aria-current={i === slide}
                aria-label={`Show slide ${i + 1}`}
                className={`t-xl flex items-center gap-2 transition-colors ${i === slide ? "text-white" : "text-white/40 hover:text-white/70"}`}
              >
                {i === slide ? <span aria-hidden className="h-px w-6 bg-white" /> : null}
                {String(i + 1).padStart(2, "0")}
              </button>
            </li>
          ))}
        </ol>
      ) : null}

      <dialog
        ref={dialogRef}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(960px,92vw)] bg-black p-0 text-white backdrop:bg-black/80"
      >
        <button type="button" onClick={() => dialogRef.current?.close()} className="absolute top-2 right-3 z-10 text-[28px] leading-none" aria-label="Close">
          ×
        </button>
        {brandFilmUrl ? (
          isVideoFile ? (
            <video src={brandFilmUrl} controls playsInline poster={poster} className="block aspect-video w-full" />
          ) : (
            <iframe src={brandFilmUrl} title="Gera brand film" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="block aspect-video w-full" />
          )
        ) : (
          <p className="p-10 text-center text-[18px]">The Gera brand film is coming soon.</p>
        )}
      </dialog>
    </section>
  );
}
