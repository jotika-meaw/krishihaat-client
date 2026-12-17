"use client"

import { cn } from "cn"

export type FilterTab = { value: string; label: string; count?: number }

/** Pill filter tabs used across the dashboards (status, role). */
export function FilterTabs({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: FilterTab[]
  value: string
  onChange: (value: string) => void
  label: string
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
      {tabs.map((t) => {
        const active = t.value === value
        return (
          <button
            key={t.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(t.value)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors",
              active
                ? "bg-foreground text-background shadow-xs"
                : "bg-muted text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
            {t.count !== undefined && <span className="text-xs tabular-nums opacity-70">{t.count}</span>}
          </button>
        )
      })}
    </div>
  )
}
