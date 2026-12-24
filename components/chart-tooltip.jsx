"use client";

import { formatMoney } from "@/lib/format";

/**
 * Tooltip body shared by the bar charts: the hovered label, then one line per
 * series with its colour swatch and the amount.
 */
export function ChartTooltip({ active, payload, label, format = formatMoney }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="min-w-[150px] rounded-lg border bg-popover px-3 py-2 text-xs text-popover-foreground shadow-pop">
      {label != null && <div className="mb-1.5 font-semibold">{label}</div>}
      <div className="space-y-1">
        {payload.map((p) => (
          <div key={p.dataKey} className="flex items-center gap-2">
            <i
              className="size-2.5 shrink-0 rounded-[3px]"
              style={{ background: p.color || p.fill }}
            />
            <span className="flex-1 text-muted-foreground">{p.name}</span>
            <span className="font-semibold">{format(p.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Axis and grid props that keep every chart's furniture quiet and on-theme. */
export const axisProps = {
  tick: { fill: "var(--muted-foreground)", fontSize: 11 },
  tickLine: false,
  axisLine: false,
};

export const gridProps = {
  stroke: "var(--grid)",
  vertical: false,
};

/** Colour key shown above a chart. */
export function ChartLegend({ items }) {
  return (
    <div className="flex flex-wrap gap-4 text-[12.5px] text-muted-foreground">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <i
            className="size-[9px] rounded-[3px]"
            style={{ background: item.color }}
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}
