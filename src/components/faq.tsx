import { ChevronDown } from "./icons";

export function Faq({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  return (
    <div className="mt-10 divide-y divide-line/70 border-y border-line/70">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-[15px] font-medium text-fg">{item.q}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-faint transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="max-w-3xl pb-5 pr-8 text-sm leading-relaxed text-muted">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}
