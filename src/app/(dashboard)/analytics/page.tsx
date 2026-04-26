"use client";
import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend, LineChart, Line } from "recharts";
import { Home, BarChart3 } from "lucide-react";
import { revenueAnalytics, churnAnalytics, customerGrowth } from "@/data/mockData";

export default function Analytics() {
  return (
    <div className="flex flex-col gap-4">
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/"><Home className="h-3.5 w-3.5 hover:text-foreground cursor-pointer" /></Link>
        <span>/</span>
        <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Analytics</span>
      </nav>

      <div className="flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-muted-foreground" />
        <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border">
          <CardHeader className="px-4 py-4">
            <CardTitle className="text-base">Revenue Trend</CardTitle>
            <CardDescription>MRR and ARR growth over time</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] px-4 pb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueAnalytics.trend} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMrrAnalytics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                    <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v / 100}`} />
                <Tooltip 
                  formatter={(v: any) => formatMoney(Number(v) || 0)} 
                  contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} 
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="mrr" 
                  name="MRR" 
                  stroke="hsl(var(--primary))" 
                  fillOpacity={1} 
                  fill="url(#colorMrrAnalytics)" 
                  strokeWidth={3}
                  isAnimationActive={true}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="px-4 py-4">
            <CardTitle className="text-base">Customer Growth</CardTitle>
            <CardDescription>New vs Churned customers per month</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] px-4 pb-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={customerGrowth} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="barGradientNewAnalytics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--chart-2))" stopOpacity={1} />
                    <stop offset="100%" stopColor="hsl(var(--chart-2))" stopOpacity={0.7} />
                  </linearGradient>
                  <linearGradient id="barGradientChurnAnalytics" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity={1} />
                    <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity={0.7} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} 
                />
                <Legend />
                <Bar 
                  dataKey="new" 
                  name="New Customers" 
                  fill="url(#barGradientNewAnalytics)" 
                  radius={[4, 4, 0, 0]} 
                  isAnimationActive={true}
                  animationDuration={1500}
                />
                <Bar 
                  dataKey="churned" 
                  name="Churned" 
                  fill="url(#barGradientChurnAnalytics)" 
                  radius={[4, 4, 0, 0]} 
                  isAnimationActive={true}
                  animationDuration={1500}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border lg:col-span-2">
          <CardHeader className="px-4 py-4">
            <CardTitle className="text-base">Churn Rate</CardTitle>
            <CardDescription>Monthly churn rate percentage</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] px-4 pb-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={churnAnalytics.monthlyChurn} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.4} />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip 
                  formatter={(v: any) => `${(Number(v) || 0).toFixed(2)}%`} 
                  contentStyle={{ backgroundColor: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: "8px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }} 
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="churnRate" 
                  name="Churn Rate" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: "hsl(var(--destructive))", strokeWidth: 2, stroke: "hsl(var(--background))" }} 
                  activeDot={{ r: 6, strokeWidth: 0 }} 
                  isAnimationActive={true}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}



