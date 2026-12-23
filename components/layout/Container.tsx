import type { ReactNode } from "react";

/** Content column: 1228px at the 1440px design width (side rail + 64px gutters). */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1356px] px-4 sm:px-8 xl:px-16 ${className}`}>{children}</div>;
}
