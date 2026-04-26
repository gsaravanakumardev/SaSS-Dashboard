"use client";
import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatMoney, formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Home, CreditCard, LayoutList, LayoutGrid } from "lucide-react";
import { TablePagination } from "@/components/shared/TablePagination";
import { subscriptions, SubscriptionStatus, Plan, BillingCycle } from "@/data/mockData";

const statusBadgeClass = (status: string) =>
  status === "active"
    ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-400"
    : status === "trial"
      ? "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-900/50 dark:bg-yellow-900/20 dark:text-yellow-400"
      : status === "paused"
        ? "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900/50 dark:bg-orange-900/20 dark:text-orange-400"
        : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400";

export default function Subscriptions() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [statusFilter, setStatusFilter] = useState<SubscriptionStatus | "all">("all");
  const [planFilter, setPlanFilter] = useState<Plan | "all">("all");
  const [cycleFilter, setCycleFilter] = useState<BillingCycle | "all">("all");
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  const filtered = useMemo(() =>
    subscriptions.filter((s) => {
      const matchStatus = statusFilter === "all" || s.status === statusFilter;
      const matchPlan = planFilter === "all" || s.plan === planFilter;
      const matchCycle = cycleFilter === "all" || s.billingCycle === cycleFilter;
      return matchStatus && matchPlan && matchCycle;
    }),
    [statusFilter, planFilter, cycleFilter]
  );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const handleFilter = (setter: Function) => (val: any) => { setter(val); setPage(1); };

  return (
    <div className="flex flex-col gap-4">
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/"><Home className="h-3.5 w-3.5 hover:text-foreground cursor-pointer" /></Link>
        <span>/</span>
        <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Subscriptions</span>
      </nav>

      <div className="flex items-center gap-2">
        <CreditCard className="h-5 w-5 text-muted-foreground" />
        <h1 className="text-2xl font-bold tracking-tight">Subscriptions</h1>
      </div>

      <Card className="border-border">
        <CardHeader className="px-4 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <CardTitle className="text-base">All Subscriptions</CardTitle>
              <CardDescription>Manage customer billing cycles and plans</CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <Select value={statusFilter} onValueChange={handleFilter(setStatusFilter)}>
                <SelectTrigger className="h-9 w-[130px] text-sm">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
              <Select value={planFilter} onValueChange={handleFilter(setPlanFilter)}>
                <SelectTrigger className="h-9 w-[120px] text-sm">
                  <SelectValue placeholder="Plan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Plans</SelectItem>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
              <Select value={cycleFilter} onValueChange={handleFilter(setCycleFilter)}>
                <SelectTrigger className="h-9 w-[120px] text-sm">
                  <SelectValue placeholder="Billing" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cycles</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center rounded-md border border-border p-0.5 ml-2">
                <Button variant={viewMode === "table" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("table")}>
                  <LayoutList className="h-4 w-4" />
                </Button>
                <Button variant={viewMode === "card" ? "secondary" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("card")}>
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          {viewMode === "table" ? (
            <Table containerClassName="max-h-[500px] overflow-y-auto no-scrollbar relative">
              <TableHeader>
                <TableRow>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Customer</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Status</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Plan</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Amount</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Next Billing</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No subscriptions found.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((sub) => (
                    <TableRow
                      key={sub.id}
                      className="cursor-pointer hover:bg-muted/40"
                      onClick={() => router.push(`/customers/${sub.customerId}`)}
                    >
                      <TableCell className="px-4">
                        <div className="font-medium">{sub.customerName}</div>
                        <div className="text-xs text-muted-foreground">{sub.customerEmail}</div>
                      </TableCell>
                      <TableCell className="px-4">
                        <Badge variant="outline" className={statusBadgeClass(sub.status)}>
                          {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4">
                        <div className="capitalize font-medium">{sub.plan}</div>
                        <div className="text-xs text-muted-foreground capitalize">{sub.billingCycle}</div>
                      </TableCell>
                      <TableCell className="px-4 font-medium">{formatMoney(sub.amount)}</TableCell>
                      <TableCell className="px-4 text-muted-foreground">
                        {sub.status === "cancelled"
                          ? <span className="italic">Cancelled {formatDate(sub.cancelledAt)}</span>
                          : sub.nextBillingDate
                            ? formatDate(sub.nextBillingDate)
                            : "—"}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          ) : (
            <div className="max-h-[500px] overflow-y-auto no-scrollbar relative p-4">
              {paginated.length === 0 ? (
                <div className="h-24 flex items-center justify-center text-muted-foreground">
                  No subscriptions found.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginated.map((sub) => (
                    <Card
                      key={sub.id}
                      className="cursor-pointer hover:bg-muted/40 transition-colors"
                      onClick={() => router.push(`/customers/${sub.customerId}`)}
                    >
                      <CardContent className="p-4 flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <div className="min-w-0 pr-2">
                            <div className="font-medium truncate">{sub.customerName}</div>
                            <div className="text-xs text-muted-foreground truncate">{sub.customerEmail}</div>
                          </div>
                          <Badge variant="outline" className={statusBadgeClass(sub.status)}>
                            {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-xs text-muted-foreground">Plan</p>
                            <div className="font-medium capitalize">{sub.plan}</div>
                            <div className="text-[10px] text-muted-foreground capitalize">{sub.billingCycle}</div>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Amount</p>
                            <p className="font-medium">{formatMoney(sub.amount)}</p>
                          </div>
                          <div className="col-span-2 pt-2 border-t mt-1">
                            <p className="text-xs text-muted-foreground">
                              {sub.status === "cancelled"
                                ? <span className="italic">Cancelled {formatDate(sub.cancelledAt)}</span>
                                : sub.nextBillingDate
                                  ? `Next billing: ${formatDate(sub.nextBillingDate)}`
                                  : "—"}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
          <TablePagination page={page} pageSize={pageSize} total={filtered.length} totalPages={totalPages} onPageChange={setPage} onPageSizeChange={setPageSize} />
        </CardContent>
      </Card>
    </div>
  );
}



