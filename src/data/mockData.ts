export type Plan = "basic" | "pro" | "enterprise";
export type CustomerStatus = "active" | "trial" | "cancelled";
export type InvoiceStatus = "paid" | "pending" | "failed";
export type SubscriptionStatus = "active" | "trial" | "cancelled" | "paused";
export type BillingCycle = "monthly" | "yearly";
export type ActivityType =
  | "subscription_created"
  | "subscription_cancelled"
  | "invoice_paid"
  | "invoice_failed"
  | "plan_upgraded"
  | "plan_downgraded"
  | "customer_created";

export interface Customer {
  id: number;
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  plan: Plan;
  status: CustomerStatus;
  mrr: number;
  revenue: number;
  createdAt: string;
  avatarUrl: string | null;
}

export interface Subscription {
  id: number;
  customerId: number;
  customerName: string;
  customerEmail: string;
  plan: Plan;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  amount: number;
  startDate: string;
  nextBillingDate: string | null;
  cancelledAt: string | null;
}

export interface Invoice {
  id: number;
  invoiceNumber: string;
  customerId: number;
  customerName: string;
  customerEmail: string;
  plan: Plan;
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  paidAt: string | null;
  createdAt: string;
}

export interface ActivityEvent {
  id: number;
  type: ActivityType;
  description: string;
  createdAt: string;
  metadata: Record<string, unknown> | null;
}

export interface Transaction {
  id: number;
  customerName: string;
  customerEmail: string;
  amount: number;
  status: InvoiceStatus;
  date: string;
  plan: Plan;
}

// ── CUSTOMERS ──────────────────────────────────────────────────────────────────
export const customers: Customer[] = [
  { id: 1,  name: "Alex Chen",       email: "alex.chen@acmecorp.com",       company: "Acme Corp",         phone: "+1-415-555-0101", country: "US", plan: "enterprise", status: "active",    mrr: 29900, revenue: 358800, createdAt: "2024-01-10T08:00:00Z", avatarUrl: null },
  { id: 2,  name: "Jordan Smith",    email: "jordan.smith@techventures.com", company: "TechVentures Inc",  phone: "+1-212-555-0102", country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 118800, createdAt: "2024-02-14T09:00:00Z", avatarUrl: null },
  { id: 3,  name: "Morgan Davis",    email: "morgan.davis@cloudscale.io",    company: "CloudScale",        phone: "+1-310-555-0103", country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 99000,  createdAt: "2024-03-05T10:00:00Z", avatarUrl: null },
  { id: 4,  name: "Taylor Wilson",   email: "taylor.wilson@datadriven.com",  company: "DataDriven Ltd",    phone: "+44-20-5550104",  country: "UK", plan: "basic",      status: "trial",     mrr: 2900,  revenue: 5800,   createdAt: "2024-11-20T11:00:00Z", avatarUrl: null },
  { id: 5,  name: "Casey Brown",     email: "casey.brown@nexussolutions.io", company: "Nexus Solutions",   phone: "+1-647-555-0105", country: "CA", plan: "enterprise", status: "active",    mrr: 29900, revenue: 299000, createdAt: "2024-01-25T12:00:00Z", avatarUrl: null },
  { id: 6,  name: "Riley Moore",     email: "riley.moore@apexsystems.com",   company: "Apex Systems",      phone: "+61-2-55500106",  country: "AU", plan: "pro",        status: "active",    mrr: 9900,  revenue: 79200,  createdAt: "2024-04-18T13:00:00Z", avatarUrl: null },
  { id: 7,  name: "Quinn Garcia",    email: "quinn.garcia@pinnaclesoft.com", company: "Pinnacle Software", phone: "+49-30-5550107",  country: "DE", plan: "basic",      status: "cancelled", mrr: 0,     revenue: 17400,  createdAt: "2024-05-03T14:00:00Z", avatarUrl: null },
  { id: 8,  name: "Drew Martin",     email: "drew.martin@orbitanalytics.io", company: "Orbit Analytics",   phone: "+1-323-555-0108", country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 69300,  createdAt: "2024-05-22T08:30:00Z", avatarUrl: null },
  { id: 9,  name: "Avery Johnson",   email: "avery.johnson@catalystai.com",  company: "Catalyst AI",       phone: "+1-650-555-0109", country: "US", plan: "enterprise", status: "active",    mrr: 29900, revenue: 239200, createdAt: "2024-02-28T09:15:00Z", avatarUrl: null },
  { id: 10, name: "Blake Lee",       email: "blake.lee@zenithdigital.com",   company: "Zenith Digital",    phone: "+44-161-5550110", country: "UK", plan: "basic",      status: "trial",     mrr: 2900,  revenue: 2900,   createdAt: "2024-12-01T10:45:00Z", avatarUrl: null },
  { id: 11, name: "Cameron Taylor",  email: "cam.taylor@momentumlabs.io",    company: "Momentum Labs",     phone: "+1-713-555-0111", country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 59400,  createdAt: "2024-06-10T11:00:00Z", avatarUrl: null },
  { id: 12, name: "Dakota Thomas",   email: "dakota.thomas@velocityworks.com",company: "Velocity Works",  phone: "+1-404-555-0112", country: "US", plan: "basic",      status: "active",    mrr: 2900,  revenue: 20300,  createdAt: "2024-07-14T12:00:00Z", avatarUrl: null },
  { id: 13, name: "Emerson White",   email: "emerson.white@prismtech.io",    company: "Prism Technologies",phone: "+1-512-555-0113", country: "US", plan: "enterprise", status: "active",    mrr: 29900, revenue: 179400, createdAt: "2024-03-19T13:30:00Z", avatarUrl: null },
  { id: 14, name: "Finley Anderson", email: "finley.and@fusiondyn.com",      company: "Fusion Dynamics",   phone: "+61-3-55500114",  country: "AU", plan: "pro",        status: "cancelled", mrr: 0,     revenue: 39600,  createdAt: "2024-04-07T14:00:00Z", avatarUrl: null },
  { id: 15, name: "Hadley Jackson",  email: "hadley.j@claritysys.com",       company: "Clarity Systems",   phone: "+1-206-555-0115", country: "US", plan: "basic",      status: "active",    mrr: 2900,  revenue: 14500,  createdAt: "2024-08-02T08:00:00Z", avatarUrl: null },
  { id: 16, name: "Hunter Clark",    email: "hunter.clark@horizonplatforms.io",company: "Horizon Platforms",phone: "+1-720-555-0116",country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 49500,  createdAt: "2024-05-30T09:00:00Z", avatarUrl: null },
  { id: 17, name: "Kendall Lewis",   email: "kendall.l@elevatetech.com",     company: "Elevate Tech",      phone: "+44-113-5550117", country: "UK", plan: "enterprise", status: "trial",     mrr: 29900, revenue: 29900,  createdAt: "2024-11-15T10:00:00Z", avatarUrl: null },
  { id: 18, name: "Logan Walker",    email: "logan.w@vanguardsoftware.io",   company: "Vanguard Software", phone: "+1-617-555-0118", country: "US", plan: "basic",      status: "active",    mrr: 2900,  revenue: 11600,  createdAt: "2024-09-08T11:00:00Z", avatarUrl: null },
  { id: 19, name: "Madison Harris",  email: "madison.h@quantuminsights.com", company: "Quantum Insights",  phone: "+1-503-555-0119", country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 39600,  createdAt: "2024-07-01T12:00:00Z", avatarUrl: null },
  { id: 20, name: "Parker Robinson", email: "parker.r@sterlingdigital.com",  company: "Sterling Digital",  phone: "+1-214-555-0120", country: "US", plan: "enterprise", status: "active",    mrr: 29900, revenue: 119600, createdAt: "2024-06-17T13:00:00Z", avatarUrl: null },
  { id: 21, name: "Peyton Martinez", email: "peyton.m@novanetworks.io",      company: "Nova Networks",     phone: "+49-89-5550121",  country: "DE", plan: "basic",      status: "cancelled", mrr: 0,     revenue: 8700,   createdAt: "2024-08-25T14:00:00Z", avatarUrl: null },
  { id: 22, name: "Reese Thompson",  email: "reese.t@summitanalytics.com",   company: "Summit Analytics",  phone: "+1-312-555-0122", country: "US", plan: "pro",        status: "active",    mrr: 9900,  revenue: 29700,  createdAt: "2024-09-12T08:00:00Z", avatarUrl: null },
  { id: 23, name: "Sawyer Rodriguez",email: "sawyer.r@coredigital.io",       company: "Core Digital",      phone: "+1-702-555-0123", country: "US", plan: "enterprise", status: "active",    mrr: 29900, revenue: 89700,  createdAt: "2024-07-30T09:00:00Z", avatarUrl: null },
  { id: 24, name: "Sidney Miller",   email: "sidney.m@brightsolutions.com",  company: "Bright Solutions",  phone: "+1-614-555-0124", country: "US", plan: "basic",      status: "active",    mrr: 2900,  revenue: 5800,   createdAt: "2024-11-03T10:00:00Z", avatarUrl: null },
  { id: 25, name: "Skyler Williams", email: "skyler.w@synapselabs.io",       company: "Synapse Labs",      phone: "+61-7-55500125",  country: "AU", plan: "pro",        status: "trial",     mrr: 9900,  revenue: 9900,   createdAt: "2024-12-05T11:00:00Z", avatarUrl: null },
];

// ── SUBSCRIPTIONS ──────────────────────────────────────────────────────────────
export const subscriptions: Subscription[] = customers.map((c, i) => ({
  id: i + 1,
  customerId: c.id,
  customerName: c.name,
  customerEmail: c.email,
  plan: c.plan,
  status: c.status === "cancelled" ? "cancelled" : c.status === "trial" ? "trial" : "active",
  billingCycle: i % 3 === 0 ? "yearly" : "monthly",
  amount: c.plan === "enterprise" ? (i % 3 === 0 ? 299900 : 29900) : c.plan === "pro" ? (i % 3 === 0 ? 99900 : 9900) : (i % 3 === 0 ? 29900 : 2900),
  startDate: c.createdAt,
  nextBillingDate: c.status === "cancelled" ? null : new Date(new Date(c.createdAt).getTime() + (i % 3 === 0 ? 365 : 30) * 24 * 60 * 60 * 1000 * Math.ceil((Date.now() - new Date(c.createdAt).getTime()) / ((i % 3 === 0 ? 365 : 30) * 24 * 60 * 60 * 1000))).toISOString(),
  cancelledAt: c.status === "cancelled" ? new Date(new Date(c.createdAt).getTime() + 90 * 24 * 60 * 60 * 1000).toISOString() : null,
}));

// ── INVOICES ──────────────────────────────────────────────────────────────────
const invoiceStatuses: InvoiceStatus[] = ["paid", "paid", "paid", "paid", "pending", "failed"];
export const invoices: Invoice[] = customers.flatMap((c, ci) =>
  Array.from({ length: 5 + (ci % 4) }, (_, j) => {
    const dateOffset = (j + 1) * 30 * 24 * 60 * 60 * 1000;
    const createdAt = new Date(new Date(c.createdAt).getTime() + dateOffset).toISOString();
    const status = invoiceStatuses[(ci + j) % invoiceStatuses.length];
    return {
      id: ci * 8 + j + 1,
      invoiceNumber: `INV-${String(1000 + ci * 8 + j).padStart(6, "0")}`,
      customerId: c.id,
      customerName: c.name,
      customerEmail: c.email,
      plan: c.plan,
      amount: c.mrr > 0 ? c.mrr : 2900,
      status,
      dueDate: new Date(new Date(createdAt).getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      paidAt: status === "paid" ? new Date(new Date(createdAt).getTime() + 5 * 24 * 60 * 60 * 1000).toISOString() : null,
      createdAt,
    };
  })
);

// ── ACTIVITY (per customer) ────────────────────────────────────────────────────
export const activityByCustomer: Record<number, ActivityEvent[]> = Object.fromEntries(
  customers.map((c) => [
    c.id,
    [
      { id: c.id * 100 + 1, type: "customer_created",       description: "Customer account created",                          createdAt: c.createdAt,                                                     metadata: { plan: c.plan } },
      { id: c.id * 100 + 2, type: "subscription_created",   description: `${c.plan} plan subscription started`,              createdAt: c.createdAt,                                                     metadata: { plan: c.plan } },
      { id: c.id * 100 + 3, type: "invoice_paid",           description: `First invoice paid — ${formatMoneyRaw(c.mrr > 0 ? c.mrr : 2900)}`, createdAt: new Date(new Date(c.createdAt).getTime() + 35 * 86400000).toISOString(), metadata: null },
      ...(c.status === "cancelled" ? [{ id: c.id * 100 + 4, type: "subscription_cancelled" as ActivityType, description: "Subscription was cancelled", createdAt: new Date(new Date(c.createdAt).getTime() + 90 * 86400000).toISOString(), metadata: { reason: "user_requested" } }] : []),
      ...(c.plan !== "basic" ? [{ id: c.id * 100 + 5, type: "plan_upgraded" as ActivityType, description: `Plan upgraded to ${c.plan}`, createdAt: new Date(new Date(c.createdAt).getTime() + 60 * 86400000).toISOString(), metadata: { plan: c.plan } }] : []),
    ] as ActivityEvent[],
  ])
);

function formatMoneyRaw(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

// ── DASHBOARD SUMMARY ─────────────────────────────────────────────────────────
const activeCustomers = customers.filter((c) => c.status === "active");
const totalMrr = activeCustomers.reduce((sum, c) => sum + c.mrr, 0);

export const dashboardSummary = {
  mrr: totalMrr,
  arr: totalMrr * 12,
  activeCustomers: activeCustomers.length,
  churnRate: 4.2,
  mrrGrowth: 12.5,
  newCustomersThisMonth: 3,
  cancelledThisMonth: 1,
};

// ── REVENUE TREND (12 months) ─────────────────────────────────────────────────
export const revenueTrend = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(2025, 3 + i, 1); // Apr 2025 → Mar 2026
  const base = 120000 + i * 18000;
  return {
    month: date.toLocaleString("en-US", { month: "short", year: "2-digit" }),
    mrr: base + Math.round(Math.sin(i) * 5000),
    arr: (base + Math.round(Math.sin(i) * 5000)) * 12,
    newRevenue: 18000 + Math.round(Math.random() * 8000),
    churnedRevenue: 4000 + Math.round(Math.random() * 2000),
  };
});

// ── SUBSCRIPTIONS BY PLAN ─────────────────────────────────────────────────────
export const subscriptionsByPlan = [
  { plan: "basic",      count: customers.filter((c) => c.plan === "basic"      && c.status === "active").length, revenue: customers.filter((c) => c.plan === "basic"      && c.status === "active").reduce((s, c) => s + c.mrr, 0) },
  { plan: "pro",        count: customers.filter((c) => c.plan === "pro"        && c.status === "active").length, revenue: customers.filter((c) => c.plan === "pro"        && c.status === "active").reduce((s, c) => s + c.mrr, 0) },
  { plan: "enterprise", count: customers.filter((c) => c.plan === "enterprise" && c.status === "active").length, revenue: customers.filter((c) => c.plan === "enterprise" && c.status === "active").reduce((s, c) => s + c.mrr, 0) },
];

// ── RECENT TRANSACTIONS ────────────────────────────────────────────────────────
export const recentTransactions: Transaction[] = invoices
  .filter((inv) => inv.status !== "pending")
  .slice(0, 10)
  .map((inv) => ({
    id: inv.id,
    customerName: inv.customerName,
    customerEmail: inv.customerEmail,
    amount: inv.amount,
    status: inv.status,
    date: inv.createdAt,
    plan: inv.plan,
  }));

// ── ANALYTICS ─────────────────────────────────────────────────────────────────
export const revenueAnalytics = {
  totalRevenue: invoices.filter((i) => i.status === "paid").reduce((s, i) => s + i.amount, 0),
  averageMrr: totalMrr,
  trend: revenueTrend,
  byPlan: subscriptionsByPlan,
};

export const churnAnalytics = {
  overallChurnRate: 4.2,
  monthlyChurn: Array.from({ length: 12 }, (_, i) => {
    const date = new Date(2025, 3 + i, 1);
    const churned = 1 + Math.round(Math.random() * 3);
    const retained = 80 + Math.round(Math.random() * 30);
    return {
      month: date.toLocaleString("en-US", { month: "short", year: "2-digit" }),
      churnRate: Math.round((churned / (churned + retained)) * 10000) / 100,
      churned,
      retained,
    };
  }),
  churnByPlan: [
    { plan: "basic",      churnRate: 6.1, churned: 3 },
    { plan: "pro",        churnRate: 3.4, churned: 2 },
    { plan: "enterprise", churnRate: 1.2, churned: 1 },
  ],
};

export const customerGrowth = Array.from({ length: 12 }, (_, i) => {
  const date = new Date(2025, 3 + i, 1);
  const added = 3 + Math.round(Math.random() * 5);
  const churned = Math.round(Math.random() * 2);
  return {
    month: date.toLocaleString("en-US", { month: "short", year: "2-digit" }),
    total: 18 + i * 2 + added - churned,
    new: added,
    churned,
    net: added - churned,
  };
});
