"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { tk } from "@/lib/format"

const revenueConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig

const ordersConfig = {
  orders: { label: "Orders", color: "var(--chart-3)" },
} satisfies ChartConfig

/** ৳4.1L / ৳412k style axis labels. */
const takaAxis = (v: number) => {
  if (v >= 100000) return `৳${parseFloat((v / 100000).toFixed(1))}L`
  if (v >= 1000) return `৳${Math.round(v / 1000)}k`
  return `৳${v}`
}

const monthLabel = (m: string) => {
  const d = new Date(`${m}-01T00:00:00`)
  return Number.isNaN(d.getTime()) ? m : d.toLocaleDateString("en-GB", { month: "short", year: "2-digit" })
}

export function RevenueByCategoryChart({ data }: { data: { category: string; revenue: number }[] }) {
  return (
    <ChartContainer config={revenueConfig} className="aspect-auto h-64 w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="category"
          tickLine={false}
          axisLine={false}
          interval={0}
          angle={-18}
          textAnchor="end"
          height={58}
          tick={{ fontSize: 12 }}
        />
        <YAxis tickFormatter={takaAxis} tickLine={false} axisLine={false} width={54} tick={{ fontSize: 12 }} />
        <ChartTooltip content={<ChartTooltipContent formatter={(value) => tk(Number(value))} />} cursor={false} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[6, 6, 0, 0]} maxBarSize={56} />
      </BarChart>
    </ChartContainer>
  )
}

export function OrdersPerMonthChart({ data }: { data: { month: string; orders: number }[] }) {
  return (
    <ChartContainer config={ordersConfig} className="aspect-auto h-56 w-full">
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickFormatter={monthLabel} tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={36} tick={{ fontSize: 12 }} />
        <ChartTooltip
          content={<ChartTooltipContent formatter={(value) => `${Number(value).toLocaleString("en-IN")} orders`} />}
          cursor={false}
        />
        <Bar dataKey="orders" fill="var(--color-orders)" radius={[6, 6, 0, 0]} maxBarSize={44} />
      </BarChart>
    </ChartContainer>
  )
}
