import { Reveal } from "./Reveal";

/**
 * Editorial spread divider — folio + italic chapter title.
 * Sits between sections like the title page of a new chapter in a magazine.
 */
export function ChapterDivider({
  folio,
  title,
  caption,
}: {
  folio: string;
  title: string;
  caption?: string;
}) {
  return (
    <div className="relative py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-12 items-center gap-6">
        <Reveal className="col-span-2 md:col-span-1">
          <div className="text-eyebrow text-chrome">{folio}</div>
        </Reveal>
        <Reveal delay={100} className="col-span-10 md:col-span-2">
          <div className="hairline w-full" />
        </Reveal>
        <Reveal delay={200} className="col-span-12 md:col-span-6 text-center">
          <h3 className="font-serif italic text-3xl md:text-5xl text-ivory whitespace-nowrap">
            {title}
          </h3>
        </Reveal>
        <Reveal delay={300} className="hidden md:block md:col-span-2">
          <div className="hairline w-full" />
        </Reveal>
        <Reveal delay={400} className="hidden md:block md:col-span-1 text-right">
          <div className="text-eyebrow text-chrome">
            {caption ?? "Cont."}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
