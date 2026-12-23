import Image from "next/image";

type Props = {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  /** e.g. "1 - 4" */
  label: string;
  tone?: "dark" | "light";
  className?: string;
};

/** Prev/next carets with the "1 - 4" counter. Disabled caret drops to 20% opacity, as in Figma. */
export function CarouselNav({ onPrev, onNext, canPrev, canNext, label, tone = "dark", className = "" }: Props) {
  const caret = tone === "light" ? "/images/icons/caret-white.svg" : "/images/icons/caret-black.svg";
  const btn = "flex size-6 items-center justify-center transition-opacity disabled:cursor-default disabled:opacity-20 enabled:hover:opacity-70";
  return (
    <div className={`flex items-center gap-[18px] ${className}`}>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onPrev} disabled={!canPrev} aria-label="Previous" className={btn}>
          <Image src={caret} alt="" width={24} height={24} className="rotate-90" />
        </button>
        <button type="button" onClick={onNext} disabled={!canNext} aria-label="Next" className={btn}>
          <Image src={caret} alt="" width={24} height={24} className="-rotate-90" />
        </button>
      </div>
      <p aria-live="polite" className={`type-body-l whitespace-nowrap ${tone === "light" ? "text-white" : "text-text"}`}>
        {label}
      </p>
    </div>
  );
}
