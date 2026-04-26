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
import { Download, Home, Receipt, LayoutList, LayoutGrid } from "lucide-react";
import { TablePagination } from "@/components/shared/TablePagination";
import { invoices, InvoiceStatus } from "@/data/mockData";

const statusBadgeClass = (status: string) =>
  status === "paid"
    ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-400"
    : status === "pending"
      ? "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-900/50 dark:bg-yellow-900/20 dark:text-yellow-400"
      : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400";

export default function Invoices() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [viewMode, setViewMode] = useState<"table" | "card">("table");

  const filtered = useMemo(() =>
    invoices.filter((inv) => statusFilter === "all" || inv.status === statusFilter),
    [statusFilter]
  );

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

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
        <span className="text-foreground font-medium">Invoices</span>
      </nav>

      <div className="flex items-center gap-2">
        <Receipt className="h-5 w-5 text-muted-foreground" />
        <h1 className="text-2xl font-bold tracking-tight">Invoices</h1>
      </div>

      <Card className="border-border">
        <CardHeader className="px-4 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <CardTitle className="text-base">Billing History</CardTitle>
              <CardDescription>Review past invoices and payment statuses</CardDescription>
            </div>
            <div className="flex justify-end items-center gap-2">
              <Select value={statusFilter} onValueChange={(val: any) => { setStatusFilter(val); setPage(1); }}>
                <SelectTrigger className="h-9 w-[150px] text-sm">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex items-center rounded-md border border-border p-0.5">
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
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Invoice</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Customer</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Status</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Amount</TableHead>
                  <TableHead className="px-4 sticky top-0 bg-background z-20">Date</TableHead>
                  <TableHead className="px-4 text-right sticky top-0 bg-background z-20">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      No invoices found.
                    </TableCell>
                  </TableRow>
                ) : (
                  paginated.map((invoice) => (
                    <TableRow key={invoice.id} className="hover:bg-muted/40">
                      <TableCell className="px-4 font-medium">{invoice.invoiceNumber}</TableCell>
                      <TableCell className="px-4 cursor-pointer" onClick={() => router.push(`/customers/${invoice.customerId}`)}>
                        <div className="font-medium hover:underline">{invoice.customerName}</div>
                        <div className="text-xs text-muted-foreground">{invoice.customerEmail}</div>
                      </TableCell>
                      <TableCell className="px-4">
                        <Badge variant="outline" className={statusBadgeClass(invoice.status)}>
                          {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-4 font-medium">{formatMoney(invoice.amount)}</TableCell>
                      <TableCell className="px-4 text-muted-foreground">{formatDate(invoice.createdAt)}</TableCell>
                      <TableCell className="px-4 text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Download PDF">
                          <Download className="h-4 w-4" />
                        </Button>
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
                  No invoices found.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paginated.map((invoice) => (
                    <Card key={invoice.id}>
                      <CardContent className="p-4 flex flex-col gap-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-medium text-lg">{invoice.invoiceNumber}</div>
                            <div className="text-xs text-muted-foreground">{formatDate(invoice.createdAt)}</div>
                          </div>
                          <Badge variant="outline" className={statusBadgeClass(invoice.status)}>
                            {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                          </Badge>
                        </div>
                        <div className="rounded-md bg-muted/30 p-3 flex flex-col gap-1 cursor-pointer hover:bg-muted/50" onClick={() => router.push(`/customers/${invoice.customerId}`)}>
                          <p className="text-xs text-muted-foreground">Billed to</p>
                          <div className="font-medium">{invoice.customerName}</div>
                          <div className="text-xs text-muted-foreground truncate">{invoice.customerEmail}</div>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <div>
                            <p className="text-xs text-muted-foreground">Amount Due</p>
                            <p className="font-bold text-lg">{formatMoney(invoice.amount)}</p>
                          </div>
                          <Button variant="outline" size="sm" className="h-8 gap-1" title="Download PDF">
                            <Download className="h-3.5 w-3.5" /> PDF
                          </Button>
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



