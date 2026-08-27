import { cn } from "@/lib/cn";

type Size = "hero" | "xl" | "lg" | "md";

/* Section headings cap at ~55% of the hero's display size — a mid-page heading
   reaching hero scale is its own failure, separate from the hero's own sizing. */
const sizes: Record<Size, string> = {
  hero: "text-[2.75rem] sm:text-[4rem] lg:text-[5.25rem]",
  xl: "text-[2rem] sm:text-[2.75rem] lg:text-[3.25rem]",
  lg: "text-[1.75rem] sm:text-[2.125rem] lg:text-[2.5rem]",
  md: "text-xl sm:text-2xl",
};

/**
 * Two authoring marks, both plain text so headings stay editable in `data/`:
 *   *emphasis*  the run jumps from 300 to 800 inside the line
 *   |           a hard line break
 *
 * "A tető ritkán *a tetőn* romlik el.|Általában *a megállapodáson*."
 */
export function Split({ text }: { text: string }) {
  return (
    <>
      {text.split("|").map((line, li) => (
        <span key={li} className="block">
          {line.split("*").map((part, i) =>
            i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>,
          )}
        </span>
      ))}
    </>
  );
}

export default function Display({
  as: Tag = "h2",
  text,
  size = "xl",
  className,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  size?: Size;
  className?: string;
}) {
  return (
    <Tag className={cn("display", sizes[size], className)}>
      <Split text={text} />
    </Tag>
  );
}
