import Image from "next/image";
import { Button } from "@/components/ui/Button";

export type FinderFilter = { name: string; label: string; options: string[] };

type Props = {
  title: string;
  filters: FinderFilter[];
  /** Current values (the listing page passes its search params so the form shows the active filters). */
  values?: Record<string, string | undefined>;
  /** Extra params kept on submit, e.g. the active segment tab on the listing page. */
  keep?: Record<string, string | undefined>;
};

/**
 * Figma: "Find the Gera property that fits your life." (2789:16366 / 2746:15212).
 * A plain GET form to /projects, so filters land in the URL and work without JavaScript.
 */
export function PropertyFinder({ title, filters, values = {}, keep = {} }: Props) {
  return (
    <div className="flex flex-col items-center gap-12 bg-brand px-6 py-12">
      <h3 className="t-h4s text-center text-white">{title}</h3>
      <form action="/projects" method="get" className="flex w-full flex-col items-stretch gap-8 lg:flex-row lg:items-end lg:gap-12">
        {Object.entries(keep).map(([k, v]) => (v ? <input key={k} type="hidden" name={k} value={v} /> : null))}
        <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filters.map((f) => (
            <label key={f.name} className="relative block">
              <span className="sr-only">{f.label}</span>
              <select
                name={f.name}
                defaultValue={values[f.name] ?? ""}
                className="t-l w-full cursor-pointer appearance-none border-b-[0.5px] border-white bg-transparent p-3 pr-10 text-white focus:outline-none focus-visible:bg-white/5"
              >
                <option value="" className="text-ink">{f.label}</option>
                {f.options.map((o) => (
                  <option key={o} value={o} className="text-ink">{o}</option>
                ))}
              </select>
              <Image src="/images/icons/chevron-down-white.svg" alt="" width={24} height={24} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2" />
            </label>
          ))}
        </div>
        <Button type="submit" tone="light" className="lg:w-[274px] lg:shrink-0">
          Show matching properties
        </Button>
      </form>
    </div>
  );
}
