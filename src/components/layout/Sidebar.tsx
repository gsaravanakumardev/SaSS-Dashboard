"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, CreditCard, Receipt, BarChart3, Settings, LogOut, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/subscriptions", label: "Subscriptions", icon: CreditCard },
  { href: "/invoices", label: "Invoices", icon: Receipt },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const location = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative flex h-screen flex-col border-r border-border bg-sidebar text-sidebar-foreground transition-all duration-200",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Logo — matches main header h-14 */}
      <div className={cn("flex h-14 shrink-0 items-center border-b border-border px-4", collapsed && "justify-center px-0")}>
        <Link href="/">
          <span className="flex items-center gap-3 cursor-pointer">
            <Image src="/logo.png" alt="Billflow Logo" width={32} height={32} className="rounded shrink-0 shadow-sm" />
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight truncate">Billflow</span>
            )}
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-2 py-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive =
            link.href === "/dashboard"
              ? location === "/dashboard"
              : location === link.href || location.startsWith(link.href + "/");
          return (
            <Link key={link.href} href={link.href} className="outline-none block">
              <span
                className={cn(
                  "flex h-9 items-center gap-3 rounded px-2 text-sm font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  collapsed && "justify-center px-0"
                )}
                title={collapsed ? link.label : undefined}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{link.label}</span>}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom sign-out */}
      <div className="mt-auto border-t border-border px-2 py-4">
        <Link href="/">
          <button
            className={cn(
              "flex h-9 w-full items-center gap-3 rounded px-2 text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
              collapsed && "justify-center px-0"
            )}
            title={collapsed ? "Back to home" : undefined}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Back to home</span>}
          </button>
        </Link>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="absolute -right-3 top-[4.5rem] z-10 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-muted-foreground hover:text-foreground transition-colors"
      >
        {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
      </button>
    </aside>
  );
}
