"use client";
import { useState, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { formatMoney, formatDate } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Home, Users, LayoutList, LayoutGrid } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TablePagination } from "@/components/shared/TablePagination";
import { customers, CustomerStatus, Plan } from "@/data/mockData";

const statusBadgeClass = (status: string) =>
  status === "active"
    ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-400"
    : status === "trial"
      ? "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-900/50 dark:bg-yellow-900/20 dark:text-yellow-400"
      : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400";

export default function Customers() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CustomerStatus | "all">("all");
  const [planFilter, setPlanFilter] = useState<Plan | "all">("all");
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return customers.filter((c) => {
      const matchSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.company.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || c.status === statusFilter;
      const matchPlan = planFilter === "all" || c.plan === planFilter;
      return matchSearch && matchStatus && matchPlan;
    });
  }, [search, statusFilter, planFilter]);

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
        <span className="text-foreground font-medium">Customers</span>
      </nav>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-muted-foreground" />
          <h1 className="text-2xl font-bold tracking-tight">Customers</h1>
        </div>
        <Button size="sm">Add Customer</Button>
      </div>

      <Card className="border-border">
        <CardHeader className="px-4 py-4">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <CardTitle className="text-base">Customers Directory</CardTitle>
              <CardDescription>View and manage all customer accounts</CardDescription>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search name or email..."
                  className="pl-9 h-9 w-full sm:w-[200px]"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Select value={statusFilter} onValueChange={handleFilter(setStatusFilter)}>
                  <SelectTrigger className="h-9 w-[130px] text-sm">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="trial">Trial</SelectItem>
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
                  <TableHead className="px-4 sticky top-0 bg-background z-20">MRR</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No customers found.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((customer) => (
                    <TableRow
                      key={customer.id}
                      className="cursor-pointer hover:bg-muted/40"
                      onClick={() => router.push(`/customers/${customer.id}`)}
                    >
                      <TableCell className="px-4">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">{customer.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{customer.name}</div>
                            <div className="text-xs text-muted-foreground">{customer.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-4">
                        <Badge variant="outline" className={statusBadgeClass(customer.status)}>
                          {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4 capitalize text-muted-foreground">{customer.plan}</TableCell>
                      <TableCell className="px-4 font-medium">{formatMoney(customer.mrr)}</TableCell>
                      <TableCell className="px-4 text-muted-foreground">{formatDate(customer.createdAt)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          ) : (
            <div className="max-h-[500px] overflow-y-auto no-scrollbar relative p-4">
              {paginated.length === 0 ? (
                <div className="h-24 flex items-center justify-center text-muted-foreground">
                  No customers found.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginated.map((customer) => (
                    <Card
                      key={customer.id}
                      className="cursor-pointer hover:bg-muted/40 transition-colors"
                      onClick={() => router.push(`/customers/${customer.id}`)}
                    >
                      <CardContent className="p-4 flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="text-sm font-medium">{customer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <div className="font-medium truncate">{customer.name}</div>
                              <div className="text-xs text-muted-foreground truncate">{customer.email}</div>
                            </div>
                          </div>
                          <Badge variant="outline" className={statusBadgeClass(customer.status)}>
                            {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div>
                            <p className="text-xs text-muted-foreground">Plan</p>
                            <p className="font-medium capitalize">{customer.plan}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">MRR</p>
                            <p className="font-medium">{formatMoney(customer.mrr)}</p>
                          </div>
                          <div className="col-span-2 pt-2 border-t mt-1">
                            <p className="text-xs text-muted-foreground">Joined: {formatDate(customer.createdAt)}</p>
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



