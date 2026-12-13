"use client";

import Link from "next/link";
import { BarChart3, ChevronDown, FileText, Users } from "lucide-react";
import { THEMES, useTheme } from "@/context/ThemeContext";
import { dashboardSummary } from "@/data/mockData";
import { formatMoney } from "@/lib/utils";

const FEATURES = [
  {
    icon: BarChart3,
    title: "Revenue analytics",
    description: "See recurring revenue and growth in one clear overview.",
  },
  {
    icon: Users,
    title: "Customer management",
    description: "Keep customer details and subscription status together.",
  },
  {
    icon: FileText,
    title: "Smart invoicing",
    description: "Create invoices and track payments from one place.",
  },
];

const METRICS = [
  { label: "Monthly revenue", value: formatMoney(dashboardSummary.mrr) },
  { label: "Active customers", value: dashboardSummary.activeCustomers.toLocaleString() },
  { label: "Annual revenue", value: formatMoney(dashboardSummary.arr) },
  { label: "Churn rate", value: `${dashboardSummary.churnRate.toFixed(1)}%` },
];

export default function Home() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex min-h-screen w-full flex-col overflow-auto bg-background text-foreground md:h-screen md:flex-row md:overflow-hidden">
      {/* Left panel: 40% */}
      <div className="flex w-full items-center bg-background px-6 py-8 md:w-[40%] md:overflow-y-auto lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <Link href="/" className="mb-8 inline-flex items-center font-semibold">
            <span className="text-lg">Billflow</span>
          </Link>

          <h2 className="text-2xl font-semibold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Manage subscriptions, invoices, and customer revenue from one
            straightforward dashboard.
          </p>

          <Link
            href="/dashboard"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Go to dashboard
          </Link>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-background px-2 text-muted-foreground">
                Your business at a glance
              </span>
            </div>
          </div>

          <section
            aria-label="Dashboard overview"
            className="overflow-hidden rounded-lg border border-border bg-card"
          >
            <div className="grid grid-cols-2 divide-x divide-y divide-border [&>*:nth-child(-n+2)]:border-t-0">
              {METRICS.map((metric) => (
                <div key={metric.label} className="px-4 py-4">
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                  <p className="mt-1 text-xl font-semibold tracking-tight">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Right panel: 60% */}
      <div className="relative flex w-full flex-col justify-center overflow-hidden bg-primary/5 px-6 py-12 md:w-[60%] lg:px-20">
        <div className="relative z-10 w-full">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-primary min-[1300px]:text-5xl min-[1520px]:text-6xl min-[1920px]:text-7xl">
            Billing made simple
            <br />
            for growing teams
          </h1>

          <h2 className="mt-4 max-w-2xl text-lg font-normal text-muted-foreground min-[1300px]:text-xl min-[1920px]:text-3xl min-[1920px]:leading-[44px]">
            Everything you need to run billing, kept in one simple workspace.
          </h2>

          <div className="mt-8 grid w-fit grid-cols-1 gap-x-10 gap-y-2 lg:grid-cols-1 min-[1300px]:gap-y-4">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3 py-2 min-[1520px]:gap-4">
                <Icon
                  className="mt-0.5 h-6 w-6 shrink-0 text-muted-foreground min-[1600px]:h-7 min-[1600px]:w-7"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating theme switcher, bottom right */}
        <div className="absolute bottom-6 right-6 z-20">
          <label className="sr-only" htmlFor="theme">
            Color theme
          </label>
          <div className="relative">
            <select
              id="theme"
              value={theme}
              onChange={(event) => {
                const selectedTheme = THEMES.find(
                  ({ value }) => value === event.currentTarget.value,
                );
                if (selectedTheme) setTheme(selectedTheme.value);
              }}
              className="h-10 appearance-none rounded-[8px] border border-border bg-background py-2 pl-3 pr-9 text-sm"
            >
              {THEMES.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
      </div>
    </div>
  );
}