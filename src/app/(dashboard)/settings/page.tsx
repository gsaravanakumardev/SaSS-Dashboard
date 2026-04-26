"use client";
import Link from "next/link";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Home, Settings as SettingsIcon, User, Palette, CreditCard, Bell, ChevronRight, Check } from "lucide-react";
import { useTheme, THEMES, FONTS } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "profile",       label: "Profile",       icon: User,       desc: "Personal details & account" },
  { id: "appearance",    label: "Appearance",    icon: Palette,    desc: "Theme & typography" },
  { id: "billing",       label: "Billing",       icon: CreditCard, desc: "Invoice & payment settings" },
  { id: "notifications", label: "Notifications", icon: Bell,       desc: "Alert preferences" },
];

export default function Settings() {
  const { theme, font, setTheme, setFont } = useTheme();
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="flex flex-col gap-4">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/"><Home className="h-3.5 w-3.5 hover:text-foreground cursor-pointer" /></Link>
        <span>/</span>
        <Link href="/dashboard" className="hover:text-foreground">Dashboard</Link>
        <span>/</span>
        <span className="text-foreground font-medium">Settings</span>
      </nav>

      <div className="flex items-center gap-2">
        <SettingsIcon className="h-5 w-5 text-muted-foreground" />
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
      </div>

      {/* Fixed-width settings layout */}
      <div className="flex gap-6 max-w-4xl">
        {/* Sidebar nav */}
        <aside className="w-52 shrink-0">
          <nav className="flex flex-col gap-0.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-3 rounded px-3 py-2.5 text-left transition-colors w-full group",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <div className="flex flex-col leading-none gap-0.5 min-w-0">
                    <span className="text-sm font-medium truncate">{tab.label}</span>
                    <span className={cn("text-[11px] truncate", active ? "text-primary-foreground/70" : "text-muted-foreground group-hover:text-foreground/60")}>{tab.desc}</span>
                  </div>
                  {active && <ChevronRight className="h-3.5 w-3.5 ml-auto shrink-0 opacity-70" />}
                </button>
              );
            })}
          </nav>

          {/* Plan badge */}
          <div className="mt-4 rounded border border-border p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-foreground">Current Plan</span>
              <Badge variant="secondary" className="text-[11px] px-1.5 py-0 h-4">Pro</Badge>
            </div>
            <p className="text-[11px] text-muted-foreground leading-snug">$99 / month · Renews Jun 1</p>
            <Button variant="outline" size="sm" className="mt-2 h-7 w-full text-xs">Upgrade</Button>
          </div>
        </aside>

        {/* Content panel */}
        <div className="flex-1 min-w-0">
          {/* ── Profile ── */}
          {activeTab === "profile" && (
            <div className="flex flex-col gap-4">
              {/* Avatar row */}
              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-3">Profile Picture</p>
                <div className="flex items-center gap-4">
                  <img
                    src="https://i.pravatar.cc/150?u=admin"
                    alt="Avatar"
                    className="h-16 w-16 rounded-full object-cover border border-border"
                  />
                  <div className="flex flex-col gap-1.5">
                    <Button variant="outline" size="sm" className="h-8 text-xs w-fit">Change Photo</Button>
                    <p className="text-[11px] text-muted-foreground">JPG, PNG or GIF · Max 2 MB</p>
                  </div>
                </div>
              </div>

              {/* Personal details */}
              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-3">Personal Details</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="name" className="text-xs">Full Name</Label>
                    <Input id="name" defaultValue="Admin User" className="h-9" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="email" className="text-xs">Email Address</Label>
                    <Input id="email" type="email" defaultValue="admin@billflow.inc" className="h-9" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="company" className="text-xs">Company</Label>
                    <Input id="company" defaultValue="Billflow Inc." className="h-9" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="role" className="text-xs">Role</Label>
                    <Input id="role" defaultValue="Administrator" className="h-9" />
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <Button size="sm">Save Changes</Button>
                </div>
              </div>

              {/* Password */}
              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-0.5">Password</p>
                <p className="text-[11px] text-muted-foreground mb-3">Last changed 3 months ago</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="current-pw" className="text-xs">Current Password</Label>
                    <Input id="current-pw" type="password" className="h-9" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="new-pw" className="text-xs">New Password</Label>
                    <Input id="new-pw" type="password" className="h-9" />
                  </div>
                </div>
                <div className="flex justify-end mt-4">
                  <Button variant="outline" size="sm">Update Password</Button>
                </div>
              </div>
            </div>
          )}

          {/* ── Appearance ── */}
          {activeTab === "appearance" && (
            <div className="flex flex-col gap-4">
              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-0.5">Color Theme</p>
                <p className="text-[11px] text-muted-foreground mb-4">Choose an accent color for the interface</p>
                <div className="grid grid-cols-5 gap-2">
                  {THEMES.map((t) => {
                    const active = theme === t.value;
                    return (
                      <button
                        key={t.value}
                        onClick={() => setTheme(t.value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded border py-3 px-2 text-xs font-medium transition-all",
                          active
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                        )}
                      >
                        <span
                          className={cn(
                            "relative h-9 w-9 rounded-full",
                            active && "ring-2 ring-primary ring-offset-2"
                          )}
                          style={{ background: t.color }}
                        >
                          {active && (
                            <span className="absolute inset-0 flex items-center justify-center">
                              <Check className="h-4 w-4 text-white" strokeWidth={3} />
                            </span>
                          )}
                        </span>
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-0.5">Font Family</p>
                <p className="text-[11px] text-muted-foreground mb-4">Select the typeface used across the interface</p>
                <div className="flex flex-col gap-1">
                  {FONTS.map((f) => {
                    const active = font === f.value;
                    return (
                      <button
                        key={f.value}
                        onClick={() => setFont(f.value)}
                        style={{ fontFamily: f.value }}
                        className={cn(
                          "flex items-center justify-between rounded border px-4 py-3 text-sm text-left transition-all",
                          active
                            ? "border-primary bg-primary/5 text-primary font-medium"
                            : "border-transparent hover:border-border text-foreground hover:bg-muted/40"
                        )}
                      >
                        <span>{f.label}</span>
                        <span className="text-[11px] text-muted-foreground" style={{ fontFamily: "inherit" }}>
                          {active ? (
                            <Check className="h-4 w-4 text-primary" strokeWidth={3} />
                          ) : (
                            <span className="opacity-40 text-xs">Aa</span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ── Billing ── */}
          {activeTab === "billing" && (
            <div className="flex flex-col gap-4">
              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-0.5">Payment Method</p>
                <p className="text-[11px] text-muted-foreground mb-3">Used for your Billflow subscription</p>
                <div className="flex items-center gap-3 rounded border border-border p-3 bg-muted/20">
                  <div className="h-8 w-12 rounded bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">VISA</div>
                  <div>
                    <p className="text-sm font-medium">•••• •••• •••• 4242</p>
                    <p className="text-[11px] text-muted-foreground">Expires 08 / 2027</p>
                  </div>
                  <Button variant="outline" size="sm" className="ml-auto h-7 text-xs">Change</Button>
                </div>
              </div>

              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-3">Billing Preferences</p>
                <div className="flex flex-col gap-0">
                  {[
                    { label: "Automatic Tax Calculation", desc: "Auto-calculate taxes based on customer location.", on: true },
                    { label: "Send Invoice Emails", desc: "Email invoices to customers when generated.", on: true },
                    { label: "Proration", desc: "Prorate charges on plan upgrades or downgrades.", on: true },
                    { label: "Late Payment Reminders", desc: "Remind customers about overdue invoices.", on: false },
                  ].map((item, i, arr) => (
                    <div key={i}>
                      <div className="flex items-center justify-between py-3">
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                        <Switch defaultChecked={item.on} />
                      </div>
                      {i < arr.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── Notifications ── */}
          {activeTab === "notifications" && (
            <div className="flex flex-col gap-4">
              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-0.5">Email Notifications</p>
                <p className="text-[11px] text-muted-foreground mb-3">Choose which events trigger email alerts</p>
                <div className="flex flex-col gap-0">
                  {[
                    { label: "New Subscriptions", desc: "When a new customer subscribes.", checked: true },
                    { label: "Cancellations", desc: "When a customer cancels their subscription.", checked: true },
                    { label: "Payment Failures", desc: "When a recurring payment fails.", checked: true },
                    { label: "Upcoming Renewals", desc: "48 hours before a subscription renews.", checked: false },
                    { label: "Daily Summary", desc: "A daily digest of revenue and activity.", checked: false },
                  ].map((item, i, arr) => (
                    <div key={i}>
                      <div className="flex items-center justify-between py-3">
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                        <Switch defaultChecked={item.checked} />
                      </div>
                      {i < arr.length - 1 && <Separator />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded border border-border p-4">
                <p className="text-sm font-semibold text-foreground mb-3">Notification Channels</p>
                <div className="flex flex-col gap-3">
                  {[
                    { label: "Email", placeholder: "admin@billflow.inc" },
                    { label: "Slack Webhook", placeholder: "https://hooks.slack.com/..." },
                  ].map((ch) => (
                    <div key={ch.label} className="flex items-center gap-2">
                      <Label className="text-xs w-24 shrink-0">{ch.label}</Label>
                      <Input defaultValue={ch.label === "Email" ? "admin@billflow.inc" : ""} placeholder={ch.placeholder} className="h-9 flex-1" />
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-4">
                  <Button size="sm">Save Channels</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



