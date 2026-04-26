"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { formatMoney, formatDate, formatDateTime } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Building, Mail, Phone, MapPin, Calendar, CreditCard, Activity, FileText, Home, Users, Download, ArrowLeft } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { TablePagination } from "@/components/shared/TablePagination";
import { customers, invoices, activityByCustomer } from "@/data/mockData";

const statusBadgeClass = (status: string) =>
  status === "active" || status === "paid"
    ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900/50 dark:bg-green-900/20 dark:text-green-400"
    : status === "trial" || status === "pending"
    ? "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-900/50 dark:bg-yellow-900/20 dark:text-yellow-400"
    : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400";

export default function CustomerDetail() {
  const params = useParams();
  const customerId = parseInt((params?.id as string) || "0", 10);
  const [invoicePage, setInvoicePage] = useState(1);
  const [invoicePageSize, setInvoicePageSize] = useState(5);

  const customer = customers.find((c) => c.id === customerId);
  const customerInvoices = invoices.filter((inv) => inv.customerId === customerId);
  const activity = activityByCustomer[customerId] || [];

  if (!customer) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        Customer not found
      </div>
    );
  }

  const totalInvoicePages = Math.ceil(customerInvoices.length / invoicePageSize);
  const paginatedInvoices = customerInvoices.slice((invoicePage - 1) * invoicePageSize, invoicePage * invoicePageSize);

  const subscription = {
    plan: customer.plan,
    amount: customer.mrr,
    billingCycle: "monthly",
    nextBillingDate: new Date(Date.now() + 30 * 86400000).toISOString(),
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/"><Home className="h-3.5 w-3.5 hover:text-foreground cursor-pointer" /></Link>
        <span>/</span>
        <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
        <span>/</span>
        <Link href="/customers" className="hover:text-foreground">Customers</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{customer.name}</span>
      </nav>

      {/* Back button */}
      <Link href="/customers">
        <Button variant="ghost" size="sm" className="gap-1.5 -ml-1 text-muted-foreground hover:text-foreground h-8 px-2">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Customers
        </Button>
      </Link>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border border-border">
            <AvatarFallback className="text-lg font-semibold">{customer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-xl font-bold">{customer.name}</h1>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Building className="h-3 w-3" />
              <span>{customer.company}</span>
              <span>·</span>
              <Badge variant="outline" className={statusBadgeClass(customer.status) + " text-xs h-5"}>
                {customer.status.charAt(0).toUpperCase() + customer.status.slice(1)}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Edit</Button>
          <Button variant="destructive" size="sm">Cancel</Button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="border-border">
          <CardHeader className="px-4 py-4">
            <CardTitle className="text-sm font-medium">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
              <span>{customer.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className={!customer.phone ? "text-muted-foreground italic" : ""}>{customer.phone || "No phone"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
              <span>{customer.country}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
              <span>Since {formatDate(customer.createdAt)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border lg:col-span-2">
          <CardHeader className="px-4 py-4">
            <CardTitle className="text-sm font-medium">Revenue Overview</CardTitle>
          </CardHeader>
          <CardContent className="px-4 pb-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Monthly Recurring</p>
                <p className="text-2xl font-bold">{formatMoney(customer.mrr)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Lifetime Value</p>
                <p className="text-2xl font-bold">{formatMoney(customer.revenue)}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-2">Current Plan</p>
              <div className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10">
                    <CreditCard className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium capitalize">{subscription.plan} Plan</p>
                    <p className="text-xs text-muted-foreground">{formatMoney(subscription.amount)} / {subscription.billingCycle}</p>
                  </div>
                </div>
                <div className="text-right text-xs">
                  <p className="text-muted-foreground">Next invoice</p>
                  <p className="font-medium">{formatDate(subscription.nextBillingDate)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="invoices" className="w-full">
        <TabsList>
          <TabsTrigger value="invoices" className="gap-2">
            <FileText className="h-4 w-4" /> Invoices
          </TabsTrigger>
          <TabsTrigger value="activity" className="gap-2">
            <Activity className="h-4 w-4" /> Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="invoices">
          <Card className="border-border">
            <CardContent className="px-0 pb-0">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow>
                    <TableHead className="px-4">Invoice</TableHead>
                    <TableHead className="px-4">Status</TableHead>
                    <TableHead className="px-4">Amount</TableHead>
                    <TableHead className="px-4">Due Date</TableHead>
                    <TableHead className="px-4 text-right"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedInvoices.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                        No invoices found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedInvoices.map((invoice) => (
                      <TableRow key={invoice.id}>
                        <TableCell className="px-4 font-medium">{invoice.invoiceNumber}</TableCell>
                        <TableCell className="px-4">
                          <Badge variant="outline" className={statusBadgeClass(invoice.status)}>
                            {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-4">{formatMoney(invoice.amount)}</TableCell>
                        <TableCell className="px-4 text-muted-foreground">{formatDate(invoice.dueDate)}</TableCell>
                        <TableCell className="px-4 text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Download className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
              <TablePagination page={invoicePage} pageSize={invoicePageSize} total={customerInvoices.length} totalPages={totalInvoicePages} onPageChange={setInvoicePage} onPageSizeChange={setInvoicePageSize} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="border-border">
            <CardContent className="px-4 py-4">
              {activity.length === 0 ? (
                <div className="h-24 flex items-center justify-center text-muted-foreground">No activity found.</div>
              ) : (
                <div className="flex flex-col gap-3">
                  {activity.map((event) => (
                    <div key={event.id} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground">
                        {event.type.includes("invoice") ? <FileText className="h-3.5 w-3.5" /> :
                         event.type.includes("subscription") ? <CreditCard className="h-3.5 w-3.5" /> :
                         <Activity className="h-3.5 w-3.5" />}
                      </div>
                      <div className="flex flex-1 items-center justify-between gap-2">
                        <span className="text-sm">{event.description}</span>
                        <span className="text-xs text-muted-foreground shrink-0">{formatDateTime(event.createdAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

