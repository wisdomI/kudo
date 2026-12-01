import type { Palette } from "@/types/content";

import { cn } from "@/lib/utils";

export function BrowserMock({
  palette,
  name,
  url,
  headline,
  sub,
  className,
}: {
  palette: Palette;
  name: string;
  url: string;
  headline: string;
  sub: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-surface shadow-soft",
        className,
      )}
    >
      <div
        className="flex items-center gap-2 border-b px-3 py-2.5"
        style={{ background: palette.card, borderColor: "transparent" }}
      >
        <span className="flex gap-1.5" aria-hidden="true">
          <span
            className="size-2 rounded-full"
            style={{ background: palette.muted, opacity: 0.45 }}
          />
          <span
            className="size-2 rounded-full"
            style={{ background: palette.muted, opacity: 0.45 }}
          />
          <span
            className="size-2 rounded-full"
            style={{ background: palette.muted, opacity: 0.45 }}
          />
        </span>
        <span
          className="truncate text-[11px] tracking-wide"
          style={{ color: palette.muted }}
        >
          {url}
        </span>
      </div>
      <div className="px-5 py-6 sm:px-6 sm:py-7" style={{ background: palette.bg }}>
        <div className="flex items-center justify-between gap-4">
          <span
            className="font-display text-sm font-medium tracking-[-0.04em]"
            style={{ color: palette.fg }}
          >
            {name}
          </span>
          <span
            className="hidden text-[10px] tracking-[0.16em] uppercase sm:inline"
            style={{ color: palette.muted }}
          >
            Visit · Contact
          </span>
        </div>
        <p
          className="mt-8 max-w-[16ch] font-display text-[1.7rem] leading-[0.95] tracking-[-0.045em] sm:text-4xl"
          style={{ color: palette.fg }}
        >
          {headline}
        </p>
        <p
          className="mt-3 max-w-[28ch] text-xs leading-relaxed sm:text-sm"
          style={{ color: palette.muted }}
        >
          {sub}
        </p>
        <div
          className="mt-5 inline-flex h-8 items-center rounded-md px-3 text-[11px] font-medium"
          style={{ background: palette.accent, color: "#071018" }}
        >
          Get in touch
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {["One", "Two", "Three"].map((label) => (
            <div
              key={label}
              className="flex h-16 items-end rounded-md p-2 text-[10px] tracking-wide"
              style={{ background: palette.card, color: palette.muted }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
