"use client"

import { Bell, Palette, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useTheme, THEMES, FONTS } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

export function Header() {
  const { theme, font, setTheme, setFont } = useTheme();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-4">
      <div className="flex flex-1 items-center gap-4">
        <div className="md:hidden flex items-center">
          <Image src="/logo.png" alt="Logo" width={28} height={28} className="rounded shadow-sm" />
        </div>
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search anything..."
            className="w-full bg-muted/40 border-border pl-9 h-9 text-sm focus-visible:ring-1 focus-visible:bg-transparent transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {/* Appearance popover */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              title="Appearance"
            >
              <Palette className="h-4 w-4" />
            </Button>
          </PopoverTrigger>

          <PopoverContent
            align="end"
            sideOffset={8}
            className="w-80 p-0 rounded border-border overflow-hidden"
          >
            {/* Popup header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3 bg-muted/30">
              <div>
                <p className="text-sm font-semibold text-foreground">Appearance</p>
                <p className="text-xs text-muted-foreground">Theme & typography</p>
              </div>
              <div
                className="h-8 w-8 rounded flex items-center justify-center"
                style={{ background: THEMES.find((t) => t.value === theme)?.color ?? "#6366f1" }}
              >
                <Palette className="h-4 w-4 text-white" />
              </div>
            </div>

            {/* Color theme */}
            <div className="px-4 py-3">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-2.5">
                Color Theme
              </p>
              <div className="grid grid-cols-5 gap-2">
                {THEMES.map((t) => {
                  const active = theme === t.value;
                  return (
                    <button
                      key={t.value}
                      onClick={() => setTheme(t.value)}
                      title={t.label}
                      className={cn(
                        "flex flex-col items-center gap-1.5 rounded py-2 px-1 text-[11px] font-medium transition-all",
                        active
                          ? "bg-primary/8 text-primary ring-1 ring-primary/30"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "relative h-7 w-7 rounded-full block transition-all",
                          active && "ring-2 ring-offset-1 ring-primary"
                        )}
                        style={{ background: t.color }}
                      >
                        {active && (
                          <span className="absolute inset-0 flex items-center justify-center text-white text-[10px] font-bold">
                            ✓
                          </span>
                        )}
                      </span>
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* Font family */}
            <div className="px-4 py-3">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-2.5">
                Font Family
              </p>
              <div className="flex flex-col gap-0.5">
                {FONTS.map((f) => {
                  const active = font === f.value;
                  return (
                    <button
                      key={f.value}
                      onClick={() => setFont(f.value)}
                      className={cn(
                        "flex items-center justify-between rounded px-3 py-2 text-sm text-left transition-all",
                        active
                          ? "bg-primary/8 text-primary font-medium"
                          : "text-foreground hover:bg-muted/50"
                      )}
                      style={{ fontFamily: f.value }}
                    >
                      <span>{f.label}</span>
                      {active && (
                        <span className="h-4 w-4 rounded-full bg-primary flex items-center justify-center text-[10px] text-white font-bold shrink-0">
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </PopoverContent>
        </Popover>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative h-8 w-8 text-muted-foreground hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>

        {/* Avatar */}
        <div className="ml-1 flex items-center gap-2.5 pl-2 border-l border-border">
          <div className="hidden sm:flex flex-col items-end leading-none">
            <span className="text-xs font-medium text-foreground">Admin User</span>
            <span className="text-[11px] text-muted-foreground">admin@billflow.inc</span>
          </div>
          <Avatar className="h-8 w-8 border border-border cursor-pointer rounded-full">
            <AvatarImage src="https://i.pravatar.cc/150?u=admin" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
