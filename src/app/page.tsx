"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import {
  TrendingUp,
  Users,
  Receipt,
  CreditCard,
  BarChart2,
  Palette,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: TrendingUp,
    color: "#818cf8",
    bg: "rgba(99,102,241,0.13)",
    title: "Revenue analytics",
    desc: "Track MRR, ARR, and growth with real-time charts and trend analysis.",
  },
  {
    icon: Users,
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.13)",
    title: "Customer management",
    desc: "Full lifecycle from trial to enterprise with health scores and timelines.",
  },
  {
    icon: Receipt,
    color: "#fb923c",
    bg: "rgba(251,146,60,0.13)",
    title: "Smart invoicing",
    desc: "Automated invoices, payment tracking, and retry logic for failed charges.",
  },
  {
    icon: CreditCard,
    color: "#34d399",
    bg: "rgba(52,211,153,0.13)",
    title: "Flexible subscriptions",
    desc: "Monthly, yearly, proration, and pause/cancel workflows built in.",
  },
  {
    icon: BarChart2,
    color: "#fb7185",
    bg: "rgba(251,113,133,0.13)",
    title: "Churn intelligence",
    desc: "Detect at-risk customers with cohort analysis and automated alerts.",
  },
  {
    icon: Palette,
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.13)",
    title: "Fully themeable",
    desc: "5 color themes and 5 font families, switchable live in the dashboard.",
  },
];

const STATS = [
  { value: "99.9%", label: "Uptime SLA", color: "#818cf8" },
  { value: "25+", label: "Integrations", color: "#34d399" },
  { value: "<100ms", label: "API latency", color: "#fb923c" },
  { value: "24", label: "Compliant", color: "#60a5fa" },
];

const AVATARS = [
  { initials: "A", bg: "#3730a3", fg: "#c7d2fe" },
  { initials: "M", bg: "#065f46", fg: "#a7f3d0" },
  { initials: "J", bg: "#7c2d12", fg: "#fed7aa" },
  { initials: "R", bg: "#4c0519", fg: "#fecdd3" },
];

const INTEGRATIONS = ["Stripe", "PayPal", "Chargebee", "+22 more"];

const THEMES = {
  light: {
    name: "Light",
    bg: "#f8fafc",
    surface: "rgba(99,102,241,0.12)",
    card: "#ffffff",
    border: "rgba(99,102,241,0.15)",
    borderHover: "rgba(99,102,241,0.25)",
    text: "#1e1b4b",
    muted: "#4338ca",
    accent: "#6366f1",
    accent2: "#4338ca",
    accentDim: "rgba(99,102,241,0.1)",
  },
  dark: {
    name: "Dark",
    bg: "#0b111e",
    surface: "rgba(30,41,59,0.12)",
    card: "#ffffff",
    border: "rgba(30,41,59,0.15)",
    borderHover: "rgba(30,41,59,0.25)",
    text: "#0f172a",
    muted: "#334155",
    accent: "#1e293b",
    accent2: "#0f172a",
    accentDim: "rgba(30,41,59,0.1)",
  },
  chargebee: {
    name: "Orange",
    bg: "#fbfaf9",
    surface: "rgba(249,115,22,0.12)",
    card: "#ffffff",
    border: "rgba(249,115,22,0.15)",
    borderHover: "rgba(249,115,22,0.25)",
    text: "#7c2d12",
    muted: "#9a3412",
    accent: "#f97316",
    accent2: "#ea580c",
    accentDim: "rgba(249,115,22,0.1)",
  },
  emerald: {
    name: "Emerald",
    bg: "#f5faf7",
    surface: "rgba(16,185,129,0.12)",
    card: "#ffffff",
    border: "rgba(16,185,129,0.15)",
    borderHover: "rgba(16,185,129,0.25)",
    text: "#064e3b",
    muted: "#065f46",
    accent: "#10b981",
    accent2: "#059669",
    accentDim: "rgba(16,185,129,0.1)",
  },
  violet: {
    name: "Violet",
    bg: "#faf8fb",
    surface: "rgba(168,85,247,0.12)",
    card: "#ffffff",
    border: "rgba(168,85,247,0.15)",
    borderHover: "rgba(168,85,247,0.25)",
    text: "#581c87",
    muted: "#7e22ce",
    accent: "#a855f7",
    accent2: "#9333ea",
    accentDim: "rgba(168,85,247,0.1)",
  },
};

export default function Home() {
  const [activeFeature, setActiveFeature] = useState(0);
  const { theme: activeTheme, setTheme: setActiveTheme } = useTheme();
  const [showThemes, setShowThemes] = useState(false);

  const currentTheme = THEMES[activeTheme];

  return (
    <>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body {
          height: 100%;
          overflow: hidden;
          background: ${currentTheme.bg};
        }

        :root {
          --bg: ${currentTheme.bg};
          --surface: ${currentTheme.surface};
          --card: ${currentTheme.card};
          --border: ${currentTheme.border};
          --border-hover: ${currentTheme.borderHover};
          --text: ${currentTheme.text};
          --muted: ${currentTheme.muted};
          --accent: ${currentTheme.accent};
          --accent2: ${currentTheme.accent2};
          --accent-dim: ${currentTheme.accentDim};
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      <div
        style={{
          height: "100vh",
          width: "100%",
          display: "grid",
          gridTemplateRows: "52px 1fr",
          overflow: "hidden",
          background: "var(--bg)",
          color: "var(--text)",
          fontFamily: "var(--app-font-sans, 'DM Sans', sans-serif)",
          fontSize: "14px",
          lineHeight: "1.6",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      >
        {/* ── NAV ─────────────────────────────────────────────────────── */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
            borderBottom: "1px solid var(--border)",
            background: "rgba(255,255,255,0.4)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            zIndex: 10,
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 17,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              cursor: "pointer",
            }}
          >
            <Image src="/logo.png" alt="Billflow Logo" width={28} height={28} className="rounded" style={{ flexShrink: 0 }} />
            Billflow
          </div>

          {/* Links */}
          <div
            style={{
              display: "flex",
              gap: 28,
              listStyle: "none",
            }}
          >
            {["Features", "Pricing", "Docs", "Blog"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: "var(--muted)",
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 500,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "var(--muted)")
                }
              >
                {item}
              </a>
            ))}
          </div>

          {/* Theme Switcher & CTAs */}
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {/* Theme Picker */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: showThemes ? 10 : 0,
                background: "rgba(0,0,0,0.03)",
                padding: "4px",
                borderRadius: "100px",
                border: "1px solid var(--border)",
                transition: "all 0.3s ease",
              }}
            >
              <button
                onClick={() => setShowThemes(!showThemes)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: showThemes ? "var(--accent)" : "var(--muted)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px 6px",
                  borderRadius: "50%",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (!showThemes) (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  if (!showThemes) (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                }}
              >
                <Palette size={16} strokeWidth={2.5} />
              </button>

              {showThemes && (
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    paddingRight: 6,
                    animation: "slideIn 0.3s ease-out forwards"
                  }}
                >
                  {(Object.keys(THEMES) as Array<keyof typeof THEMES>).map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setActiveTheme(t);
                        // Optional: hide after selection
                        // setShowThemes(false);
                      }}
                      title={THEMES[t].name}
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: THEMES[t].accent,
                        border: activeTheme === t ? "2px solid var(--text)" : "none",
                        cursor: "pointer",
                        padding: 0,
                        transition: "transform 0.2s",
                        transform: activeTheme === t ? "scale(1.2)" : "scale(1)",
                      }}
                      onMouseEnter={(e) => {
                        if (activeTheme !== t)
                          (e.currentTarget as HTMLElement).style.transform =
                            "scale(1.15)";
                      }}
                      onMouseLeave={(e) => {
                        if (activeTheme !== t)
                          (e.currentTarget as HTMLElement).style.transform =
                            "scale(1)";
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button
                style={{
                  padding: "6px 14px",
                  borderRadius: 8,
                  border: "1px solid var(--border)",
                  background: "transparent",
                  color: "var(--muted)",
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}
              >
                Sign in
              </button>
              <Link href="/dashboard">
                <button
                  style={{
                    padding: "6px 16px",
                    borderRadius: 8,
                    border: "none",
                    background: "var(--accent)",
                    color: "#fff",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    transition: "all 0.4s ease",
                  }}
                >
                  Go to dashboard
                  <ArrowRight size={12} />
                </button>
              </Link>
            </div>
          </div>
        </nav>

        {/* ── MAIN ─────────────────────────────────────────────────────── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 380px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* ── LEFT ──────────────────────────────────────────────────── */}
          <div
            style={{
              padding: "36px 40px 28px 40px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Glow */}
            <div
              style={{
                position: "absolute",
                width: 700,
                height: 700,
                background:
                  "radial-gradient(circle, var(--accent-dim) 0%, transparent 70%)",
                top: -200,
                left: -200,
                pointerEvents: "none",
                transition: "background 0.8s ease",
              }}
            />

            <div>
              {/* Badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "var(--accent-dim)",
                  border: "1px solid var(--border)",
                  borderRadius: 20,
                  padding: "4px 10px 4px 6px",
                  marginBottom: 18,
                  transition: "all 0.4s ease",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    display: "inline-block",
                    animation: "pulse 2s infinite",
                  }}
                />
                <style>{`
                  @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.4; }
                  }
                  @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to   { opacity: 1; transform: translateY(0); }
                  }
                `}</style>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: "var(--accent2)",
                    letterSpacing: "0.02em",
                  }}
                >
                  v2.0 — AI-powered churn guard is live
                </span>
              </div>

              {/* Headline */}
              <h1
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(32px, 4vw, 52px)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: "var(--text)",
                  marginBottom: 14,
                  animation: "fadeUp 0.7s ease both",
                }}
              >
                Billing infrastructure
                <br />
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  built for scale.
                </span>
              </h1>

              {/* Subheadline */}
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: 14,
                  maxWidth: 440,
                  lineHeight: 1.75,
                  marginBottom: 22,
                  animation: "fadeUp 0.7s ease 0.1s both",
                }}
              >
                Manage subscriptions, automate invoicing, and predict churn —
                all from one elegant dashboard built for modern SaaS teams.
              </p>

              {/* Trust */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 20,
                  animation: "fadeUp 0.7s ease 0.2s both",
                }}
              >
                <div style={{ display: "flex" }}>
                  {AVATARS.map((a, i) => (
                    <div
                      key={i}
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        border: "2px solid var(--card)",
                        marginLeft: i === 0 ? 0 : -8,
                        background: a.bg,
                        color: a.fg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 10,
                        fontWeight: 600,
                        transition: "all 0.4s ease",
                      }}
                    >
                      {a.initials}
                    </div>
                  ))}
                </div>
                <div>
                  <div
                    style={{ display: "flex", gap: 2, marginBottom: 1 }}
                  >
                    {[1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        style={{ color: "#f59e0b", fontSize: 11 }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div
                    style={{ fontSize: 11, color: "var(--muted)" }}
                  >
                    <strong style={{ color: "var(--text)", fontWeight: 600 }}>
                      4.9/5
                    </strong>{" "}
                    · Trusted by 2,000+ companies
                  </div>
                </div>
              </div>

              {/* CTA row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  animation: "fadeUp 0.7s ease 0.25s both",
                }}
              >
                <Link href="/dashboard">
                  <button
                    style={{
                      padding: "10px 22px",
                      borderRadius: 10,
                      border: "none",
                      background: "var(--accent)",
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                    }}
                  >
                    Go to dashboard
                    <ArrowRight size={13} />
                  </button>
                </Link>
              </div>

              {/* Trust badges */}
              <div
                style={{
                  display: "flex",
                  gap: 20,
                  marginTop: 24,
                  animation: "fadeUp 0.7s ease 0.35s both",
                }}
              >
                {[
                  { icon: Shield, text: "SOC 2 Type II" },
                  { icon: Globe, text: "135+ Currencies" },
                  { icon: CheckCircle2, text: "99.9% Migration" },
                  { icon: Zap, text: "AI-powered" },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      color: "var(--muted)",
                      fontSize: 11,
                      fontWeight: 500,
                    }}
                  >
                    <Icon size={12} color="var(--accent)" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* STATS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 10,
                animation: "fadeUp 0.7s ease 0.4s both",
              }}
            >
              {STATS.map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: 10,
                    padding: "12px 14px",
                    transition: "all 0.4s ease",
                    cursor: "default",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                  }}
                  onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-hover)")
                  }
                  onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)")
                  }
                >
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: 20,
                      fontWeight: 800,
                      color: "var(--accent)",
                      lineHeight: 1,
                      marginBottom: 3,
                      transition: "color 0.4s ease",
                    }}
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--muted)",
                      fontWeight: 500,
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT PANEL ───────────────────────────────────────────── */}
          <div
            style={{
              borderLeft: "1px solid var(--border)",
              background: "var(--surface)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              transition: "all 0.4s ease",
            }}
          >
            {/* Panel header */}
            <div
              style={{
                padding: "18px 20px 14px",
                borderBottom: "1px solid var(--border)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  color: "var(--accent2)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Core platform
              </div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  color: "var(--text)",
                }}
              >
                Everything you need, nothing you don't.
              </div>
            </div>

            {/* Feature list */}
            <div
              style={{
                flex: 1,
                overflow: "hidden",
                padding: 12,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              {FEATURES.map((feat, i) => {
                const Icon = feat.icon;
                const isActive = i === activeFeature;
                return (
                  <div
                    key={feat.title}
                    onClick={() => setActiveFeature(i)}
                    style={{
                      background: isActive
                        ? "var(--card)"
                        : "transparent",
                      border: "1px solid",
                      borderColor: isActive
                        ? "var(--border-hover)"
                        : "transparent",
                      borderRadius: 10,
                      padding: "12px 14px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 12,
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      position: "relative",
                      overflow: "hidden",
                      flexShrink: 0,
                      boxShadow: isActive ? "0 4px 12px rgba(0,0,0,0.03)" : "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive)
                        (e.currentTarget as HTMLElement).style.background =
                          "var(--card)";
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive)
                        (e.currentTarget as HTMLElement).style.background =
                          "transparent";
                    }}
                  >
                    {/* Icon */}
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: isActive ? "var(--accent-dim)" : "var(--surface)",
                        flexShrink: 0,
                        transition: "all 0.3s ease",
                      }}
                    >
                      <Icon size={15} color={isActive ? "var(--accent)" : "var(--muted)"} />
                    </div>

                    {/* Body */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: 13,
                          color: "var(--text)",
                          marginBottom: 2,
                        }}
                      >
                        {feat.title}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: "var(--muted)",
                          lineHeight: 1.5,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {feat.desc}
                      </div>
                    </div>

                    {/* Arrow */}
                    <ChevronRight
                      size={12}
                      color={isActive ? "var(--accent)" : "rgba(0,0,0,0.1)"}
                      style={{ flexShrink: 0, marginTop: 2, transition: "color 0.2s" }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Panel footer */}
            <div
              style={{
                padding: "12px 20px",
                borderTop: "1px solid var(--border)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontSize: 10,
                    color: "var(--muted)",
                    fontWeight: 500,
                  }}
                >
                  Integrates with
                </span>
                <div style={{ display: "flex", gap: 5 }}>
                  {INTEGRATIONS.map((name) => (
                    <div
                      key={name}
                      style={{
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: 6,
                        padding: "2px 8px",
                        fontSize: 10,
                        color: "var(--muted)",
                        fontWeight: 500,
                        transition: "all 0.4s ease",
                      }}
                    >
                      {name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}