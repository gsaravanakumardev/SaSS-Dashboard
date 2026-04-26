"use client";
import { useState } from "react";
import Link from "next/link";
import { formatMoney, formatDate } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownRight, Users, CreditCard, DollarSign, Activity, Home, TrendingUp, PieChart as PieIcon, Zap, LayoutList, LayoutGrid } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TablePagination } from "@/components/shared/TablePagination";
import { dashboardSummary, revenueTrend, subscriptionsByPlan, recentTransactions, customers, customerGrowth, churnAnalytics } from "@/data/mockData";

const PLAN_COLORS = {
  basic: "hsl(var(--chart-2))",
  pro: "hsl(var(--primary))",
  enterprise: "hsl(var(--chart-3))",
};

const statusBadgeClass = (status: string) =>
  status === "paid"
    ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-400"
    : status === "pending"
    ? "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-900/50 dark:bg-yellow-900/20 dark:text-yellow-400"
    : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400";

export default function Dashboard() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  const totalPages = Math.ceil(recentTransactions.length / pageSize);
  const paginatedTx = recentTransactions.slice((page - 1) * pageSize, page * pageSize);

  const topCustomers = [...customers]
    .filter((c) => c.status === "active")
    .sort((a, b) => b.mrr - a.mrr)
    .slice(0, 5);

  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/"><Home className="h-3.5 w-3.5 hover:text-foreground cursor-pointer" /></Link>
        <span>/</span>
        <span className="text-foreground font-medium">Dashboard</span>
      </nav>

      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KPI title="Monthly Recurring Revenue" value={formatMoney(dashboardSummary.mrr)} icon={DollarSign} trend={dashboardSummary.mrrGrowth} trendLabel="vs last month" />
        <KPI title="Active Customers" value={String(dashboardSummary.activeCustomers)} icon={Users} trend={8.3} trendLabel="vs last month" />
        <KPI title="Annual Recurring Revenue" value={formatMoney(dashboardSummary.arr)} icon={CreditCard} />
        <KPI title="Churn Rate" value={`${dashboardSummary.churnRate.toFixed(1)}%`} icon={Activity} trend={-dashboardSummary.churnRate} trendLabel="this month" reverseTrendColor />
      </div>

      {/* Insights — tabbed card */}
      <Card className="border-border">
        <CardHeader className="px-4 py-4">
          <CardTitle className="text-base">Insights</CardTitle>
          <CardDescription>Revenue trends, plan breakdown, and growth overview</CardDescription>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <Tabs defaultValue="revenue">
            <TabsList className="mb-4">
              <TabsTrigger value="revenue" className="gap-2 text-xs">
                <TrendingUp className="h-3.5 w-3.5" /> Revenue
              </TabsTrigger>
              <TabsTrigger value="plans" className="gap-2 text-xs">
                <PieIcon className="h-3.5 w-3.5" /> Plans
              </TabsTrigger>
              <TabsTrigger value="growth" className="gap-2 text-xs">
                <Zap className="h-3.5 w-3.5" /> Growth
              </TabsTrigger>
            </TabsList>

            {/* Revenue tab */}
            <TabsContent value="revenue">
              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <div className="rounded border border-border bg-muted/30 px-4 py-4">
                  <p className="text-xs text-muted-foreground">Total MRR</p>
                  <p className="text-xl font-bold">{formatMoney(dashboardSummary.mrr)}</p>
                  <p className="text-xs text-green-600 mt-1">↑ {dashboardSummary.mrrGrowth}% this month</p>
                </div>
                <div className="rounded border border-border bg-muted/30 px-4 py-4">
                  <p className="text-xs text-muted-foreground">New Revenue (this mo.)</p>
                  <p className="text-xl font-bold">{formatMoney(revenueTrend[revenueTrend.length - 1]?.newRevenue ?? 0)}</p>
                  <p className="text-xs text-muted-foreground mt-1">from new subscriptions</p>
                </div>
                <div className="rounded border border-border bg-muted/30 px-4 py-4">
                  <p className="text-xs text-muted-foreground">Churned Revenue</p>
                  <p className="text-xl font-bold">{formatMoney(revenueTrend[revenueTrend.length - 1]?.churnedRevenue ?? 0)}</p>
                  <p className="text-xs text-destructive mt-1">from cancellations</p>
                </div>
              </div>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueTrend} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorInsightMrr" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                        <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 100}`} />
                    <Tooltip 
                      formatter={(v: any) => formatMoney(Number(v) || 0)} 
                      contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="mrr" 
                      name="MRR" 
                      stroke="hsl(var(--primary))" 
                      fillOpacity={1} 
                      fill="url(#colorInsightMrr)" 
                      strokeWidth={3}
                      isAnimationActive={true}
                      animationDuration={1500}
                      animationEasing="ease-in-out"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>

            {/* Plans tab */}
            <TabsContent value="plans">
              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                {subscriptionsByPlan.map((p) => (
                  <div key={p.plan} className="rounded border border-border bg-muted/30 px-4 py-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: PLAN_COLORS[p.plan as keyof typeof PLAN_COLORS] }} />
                      <p className="text-xs font-medium capitalize text-muted-foreground">{p.plan} Plan</p>
                    </div>
                    <p className="text-xl font-bold">{p.count} customers</p>
                    <p className="text-xs text-muted-foreground mt-1">{formatMoney(p.revenue)} / month</p>
                  </div>
                ))}
              </div>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={subscriptionsByPlan} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="count" nameKey="plan">
                      {subscriptionsByPlan.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PLAN_COLORS[entry.plan as keyof typeof PLAN_COLORS] || "hsl(var(--primary))"} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v: any, name: any) => [v + " customers", (name || "").charAt(0).toUpperCase() + (name || "").slice(1)]} contentStyle={{ border: "1px solid hsl(var(--border))", borderRadius: "4px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>

            {/* Growth tab */}
            <TabsContent value="growth">
              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <div className="rounded border border-border bg-muted/30 px-4 py-4">
                  <p className="text-xs text-muted-foreground">Avg New / Month</p>
                  <p className="text-xl font-bold">{Math.round(customerGrowth.reduce((s, m) => s + m.new, 0) / customerGrowth.length)}</p>
                  <p className="text-xs text-green-600 mt-1">new customers</p>
                </div>
                <div className="rounded border border-border bg-muted/30 px-4 py-4">
                  <p className="text-xs text-muted-foreground">Avg Churn / Month</p>
                  <p className="text-xl font-bold">{Math.round(customerGrowth.reduce((s, m) => s + m.churned, 0) / customerGrowth.length)}</p>
                  <p className="text-xs text-destructive mt-1">lost customers</p>
                </div>
                <div className="rounded border border-border bg-muted/30 px-4 py-4">
                  <p className="text-xs text-muted-foreground">Current Total</p>
                  <p className="text-xl font-bold">{customerGrowth[customerGrowth.length - 1]?.total ?? 0}</p>
                  <p className="text-xs text-muted-foreground mt-1">active accounts</p>
                </div>
              </div>
              <div className="h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={customerGrowth} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="barGradientNew" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={1} />
                        <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0.7} />
                      </linearGradient>
                      <linearGradient id="barGradientChurn" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={1} />
                        <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} 
                    />
                    <Bar 
                      dataKey="new" 
                      name="New" 
                      fill="url(#barGradientNew)" 
                      radius={[3, 3, 0, 0]} 
                      isAnimationActive={true}
                      animationDuration={1500}
                    />
                    <Bar 
                      dataKey="churned" 
                      name="Churned" 
                      fill="url(#barGradientChurn)" 
                      radius={[3, 3, 0, 0]} 
                      isAnimationActive={true}
                      animationDuration={1500}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Bottom row: Recent Transactions + Top Customers */}
      <div className="grid gap-4 lg:grid-cols-5">
        {/* Recent Transactions Table */}
        <Card className="border-border lg:col-span-3">
          <CardHeader className="px-4 py-4 flex flex-row items-start justify-between">
            <div>
              <CardTitle className="text-base">Recent Transactions</CardTitle>
              <CardDescription>Latest payments and invoice activities</CardDescription>
            </div>
            <div className="flex items-center rounded-md border border-border p-0.5">
              <Button variant={viewMode === "table" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("table")}>
                <LayoutList className="h-4 w-4" />
              </Button>
              <Button variant={viewMode === "card" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("card")}>
                <LayoutGrid className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            {viewMode === "table" ? (
              <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead className="px-4">Customer</TableHead>
                  <TableHead className="px-4">Plan</TableHead>
                  <TableHead className="px-4">Amount</TableHead>
                  <TableHead className="px-4 text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedTx.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="px-4">
                      <div className="font-medium">{tx.customerName}</div>
                      <div className="text-xs text-muted-foreground">{formatDate(tx.date)}</div>
                    </TableCell>
                    <TableCell className="px-4 capitalize text-muted-foreground">{tx.plan}</TableCell>
                    <TableCell className="px-4 font-medium">{formatMoney(tx.amount)}</TableCell>
                    <TableCell className="px-4 text-right">
                      <Badge variant="outline" className={statusBadgeClass(tx.status)}>
                        {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              </Table>
            ) : (
              <div className="p-4 flex flex-col gap-3">
                {paginatedTx.map((tx) => (
                  <Card key={tx.id}>
                    <CardContent className="p-3 flex items-center justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-sm truncate">{tx.customerName}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-2 mt-0.5">
                          <span>{formatDate(tx.date)}</span>
                          <span className="capitalize px-1.5 py-0.5 rounded-sm bg-muted text-[10px]">{tx.plan}</span>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1 shrink-0">
                        <div className="font-medium text-sm">{formatMoney(tx.amount)}</div>
                        <Badge variant="outline" className={statusBadgeClass(tx.status) + " text-[10px] px-1 py-0 h-4"}>
                          {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            <TablePagination page={page} pageSize={pageSize} total={recentTransactions.length} totalPages={totalPages} onPageChange={setPage} onPageSizeChange={setPageSize} />
          </CardContent>
        </Card>

        {/* Top Customers */}
        <Card className="border-border lg:col-span-2">
          <CardHeader className="px-4 py-4">
            <CardTitle className="text-base">Top Customers</CardTitle>
            <CardDescription>By monthly recurring revenue</CardDescription>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="flex flex-col gap-3">
              {topCustomers.map((c, i) => (
                <div key={c.id} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{c.company}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold">{formatMoney(c.mrr)}</p>
                    <p className="text-xs capitalize text-muted-foreground">{c.plan}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function KPI({ title, value, icon: Icon, trend, trendLabel, reverseTrendColor = false }: {
  title: string; value: string; icon: any; trend?: number; trendLabel?: string; reverseTrendColor?: boolean;
}) {
  return (
    <Card className="border-border">
      <CardHeader className="flex flex-row items-center justify-between px-4 py-4">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <div className="text-2xl font-bold">{value}</div>
        {trend !== undefined && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
            <span className={`flex items-center ${trend > 0 ? (reverseTrendColor ? "text-destructive" : "text-green-600 dark:text-green-400") : trend < 0 ? (reverseTrendColor ? "text-green-600 dark:text-green-400" : "text-destructive") : "text-muted-foreground"}`}>
              {trend > 0 ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : trend < 0 ? <ArrowDownRight className="h-3 w-3 mr-0.5" /> : null}
              {Math.abs(trend).toFixed(1)}%
            </span>
            {trendLabel}
          </p>
        )}
      </CardContent>
    </Card>
  );
}



