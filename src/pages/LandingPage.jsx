import React, { useState } from "react";
import { Link } from "react-router";

const menus = {
  Product: [
    { title: "Control Plane & Governance", desc: "Multi-tenant workspaces, RBAC, and versioned Datafiles" },
    { title: "Edge Data Plane", desc: "Redis-cached JSON snapshots with ETag / 304 validation" },
    { title: "Telemetry & Stats Engine", desc: "Batched POST /v1/events with Z-Test & Welch's T-Test" },
  ],
  "Feature Flags": [
    { title: "Progressive Rollouts", desc: "0–10,000 basis-point canary releases with instant rollback" },
    { title: "Typed Remote Variables", desc: "BOOLEAN, INTEGER, DOUBLE, STRING, and JSON payloads" },
    { title: "Audience Targeting", desc: "Recursive AND/OR condition trees across user attributes" },
  ],
  "A/B Testing": [
    { title: "MurmurHash3 Bucketing", desc: "Deterministic 32-bit hashing across 10,000 uniform buckets" },
    { title: "Mutual Exclusion Groups", desc: "Prevent overlapping experiments from skewing user pools" },
    { title: "Statistical Significance", desc: "Automated lift, confidence intervals, and p-value analysis" },
  ],
  Governance: [
    { title: "Four-Eyes Verification", desc: "Mandatory peer approval diffs for protected environments" },
    { title: "Emergency Kill Switch", desc: "Bypass queues to zero-out faulty traffic in <100ms" },
    { title: "Immutable Audit Ledger", desc: "Append-only JSON patches with actor, IP, and timestamp" },
  ],
  Docs: [
    { title: "Zero-Hop SDK Quickstart", desc: "Embed React, Node, TypeScript, Go, Python, or Java SDKs" },
    { title: "Compiled Datafile Spec", desc: "Schema v1.0 contract, rule precedence, and fallback rules" },
    { title: "OpenAPI 3 Reference", desc: "Control Plane REST endpoints & batch ingestion schemas" },
  ],
};

const sdks = [
  { name: "React", badge: "⚛", color: "text-cyan-400" },
  { name: "Node", badge: "⬢", color: "text-emerald-400" },
  { name: "TypeScript", badge: "TS", color: "text-blue-400" },
  { name: "Go", badge: "∞", color: "text-sky-300" },
  { name: "Python", badge: "🐍", color: "text-amber-300" },
  { name: "Java", badge: "☕", color: "text-orange-400" },
];

const cards = [
  {
    code: "01 • CONTROL PLANE",
    title: "Governance & RBAC Engine",
    text: "Spring Boot 3 + PostgreSQL 16 managing multi-tenant flags, scoped Viewer/Editor/Approver/Admin roles, four-eyes peer approvals, and append-only audit logs.",
  },
  {
    code: "02 • EDGE DATA PLANE",
    title: "Compiled Datafile & MurmurHash3",
    text: "Redis 7 serves versioned JSON Datafiles with ETag / 304 Not Modified caching while local SDKs hash userId:ruleKey into 0–9999 buckets in under 1ms.",
    codeText: "userId:ruleKey",
  },
  {
    code: "03 • EXPERIMENTATION ENGINE",
    title: "Telemetry & Statistical Analysis",
    text: "Batched exposure and conversion events via POST /v1/events feed a Python FastAPI/SciPy engine computing Two-Proportion Z-Tests and Welch's T-Tests.",
    codeText: "POST /v1/events",
  },
];

const gridLines = [10, 36, 62, 88, 114];

export default function LandingPage() {
  const [openMenu, setOpenMenu] = useState(null);
  const [rolloutBps, setRolloutBps] = useState(3500);
  const [killSwitchArmed, setKillSwitchArmed] = useState(true);
  const [flagActive, setFlagActive] = useState(true);

  const activeBps = flagActive ? rolloutBps : 0;
  const rolloutPercent = (activeBps / 100).toFixed(2);
  const share = activeBps / 10000;

  const controlY = Math.round(92 - (1 - share) * 58);
  const treatmentY = Math.round(96 - share * 66);

  const controlLine = `M 0 116 C 32 116, 52 ${controlY}, 78 ${controlY} C 104 ${controlY}, 122 116, 156 116`;
  const controlFill = `${controlLine} L 156 118 L 0 118 Z`;

  const treatmentLine = `M 54 116 C 84 116, 108 ${treatmentY}, 136 ${treatmentY} C 164 ${treatmentY}, 182 116, 210 116`;
  const treatmentFill = `${treatmentLine} L 210 118 L 54 118 Z`;

  const sliderStyle = {
    background: `linear-gradient(to right, #2bb673 0%, #2bb673 ${activeBps / 100}%, rgba(51, 65, 85, 0.75) ${activeBps / 100}%, rgba(51, 65, 85, 0.75) 100%)`,
  };

  function toggleKillSwitch() {
    if (flagActive) {
      setFlagActive(false);
    } else {
      setFlagActive(true);
      if (rolloutBps === 0) {
        setRolloutBps(3500);
      }
    }
  }

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#060d0b] text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200"
      onClick={() => setOpenMenu(null)}
    >
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-130 w-130 rounded-full bg-emerald-500/8 blur-[130px]" />
        <div className="absolute top-1/3 right-[-6%] h-135 w-135 rounded-full bg-emerald-400/11 blur-[140px]" />
        <div className="absolute bottom-[-12%] left-[-8%] h-105 w-105 rounded-full bg-teal-500/[0.07] blur-[120px]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.06)_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_85%_75%_at_65%_42%,#000_55%,transparent_100%)]"
      />

      <header className="relative z-30 mx-auto max-w-6xl px-4 pt-5 sm:px-6">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between rounded-2xl border border-white/8 bg-[#101917]/80 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5">
              <svg width="26" height="24" viewBox="0 0 28 26" fill="none" aria-hidden="true">
                <path d="M2.5 3L11.8 22.5L15.4 15.2L9.6 3H2.5Z" fill="#2BB673" />
                <path d="M15.8 3L12.7 9.5L16.1 16.4L22.6 3H15.8Z" fill="#94A3B8" />
              </svg>
              <span className="text-lg font-bold tracking-tight text-white">VarynT</span>
            </Link>
            <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300">
              v4.3
            </span>
          </div>

          <div className="hidden items-center gap-1 lg:flex">
            {Object.keys(menus).map((name) => {
              const isOpen = openMenu === name;
              return (
                <div key={name} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : name)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                      isOpen ? "bg-white/8 text-white" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span>{name}</span>
                    <svg
                      className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                        isOpen ? "rotate-180 text-emerald-400" : ""
                      }`}
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 mt-2.5 w-72 rounded-xl border border-white/10 bg-[#0e1715]/95 p-2 shadow-2xl backdrop-blur-xl">
                      {menus[name].map((item) => (
                        <div key={item.title} className="rounded-lg p-2.5 transition hover:bg-white/5">
                          <div className="text-xs font-semibold text-emerald-400">{item.title}</div>
                          <div className="mt-0.5 text-xs leading-relaxed text-slate-400">{item.desc}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="#architecture"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 transition hover:text-white">
              Sign In
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2bb673] px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(43,182,115,0.35)] transition hover:bg-[#34c981]"
            >
              <span>Start Free Trial</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-950/40 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-inner">
              <span className="text-amber-300" aria-hidden="true">✦</span>
              <span>Enterprise Feature Flagging &amp; Experimentation — Now on v4.3.5</span>
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Deploy with confidence.
              <span className="mt-1 block text-[#2bb673]">Experiment at speed.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              The zero-latency feature management platform built for modern engineering teams.
              Evaluate rules in under 1ms with local SDKs, enforce four-eyes governance, and kill
              faulty code instantly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2bb673] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_8px_30px_rgba(43,182,115,0.35)] transition hover:bg-[#34c981]"
              >
                <span>Get Started Free</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#architecture"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/4 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/25 hover:bg-white/8"
              >
                <span className="text-xs text-slate-300" aria-hidden="true">▶</span>
                <span>Book a Demo</span>
              </a>
            </div>

            <div className="mt-11 space-y-2.5">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-xl border border-white/8 bg-[#0d1614]/90 px-3.5 py-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <span className="h-2 w-2 rounded-full border border-emerald-400/80" />
                  Zero-hop SDKs for:
                </span>
                {sdks.map((sdk, i) => (
                  <React.Fragment key={sdk.name}>
                    <span className="inline-flex items-center gap-1 font-medium text-slate-200">
                      <span className={`font-mono text-[11px] ${sdk.color}`}>{sdk.badge}</span>
                      <span>{sdk.name}</span>
                    </span>
                    {i < sdks.length - 1 && <span className="text-slate-600">•</span>}
                  </React.Fragment>
                ))}
              </div>

              <div>
                <div className="inline-flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#0d1614]/80 px-3 py-1.5 text-xs text-slate-400">
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-400/60 text-[9px] text-emerald-400">
                    ✓
                  </span>
                  <span>
                    Evaluation latency: <strong className="font-mono font-semibold text-slate-200">&lt; 1ms</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl bg-linear-to-tr from-emerald-500/15 via-teal-500/5 to-emerald-400/15 blur-2xl"
            />

            <div className="relative rounded-2xl border border-white/10 bg-[#111b19]/85 p-5 shadow-[0_25px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-6">
              <div>
                <div className="font-mono text-base font-semibold tracking-tight text-white sm:text-lg">
                  checkout_v2_instant_refund
                </div>
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">STATUS:</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                      flagActive
                        ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-400"
                        : "border-rose-500/40 bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {flagActive ? "ACTIVE" : "KILLED (0%)"}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300">
                    Traffic Rollout: <strong className="font-mono font-semibold text-white">{rolloutPercent}%</strong>{" "}
                    <span className="font-mono text-slate-400">({activeBps.toLocaleString()} / 10,000 bps)</span>
                  </span>
                </div>

                <div className="relative mt-2.5 flex items-center">
                  <input
                    type="range"
                    min={0}
                    max={10000}
                    step={100}
                    value={activeBps}
                    disabled={!flagActive}
                    onChange={(e) => setRolloutBps(Number(e.target.value))}
                    aria-label="Traffic rollout basis points"
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700/80 accent-[#2bb673] disabled:cursor-not-allowed disabled:opacity-50"
                    style={sliderStyle}
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-3.5 sm:grid-cols-12">
                <div className="space-y-3 sm:col-span-6">
                  <div className="rounded-xl border border-amber-500/25 bg-[#1b1914]/90 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                      <span
                        className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-amber-400/50 text-[10px]"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>Four-Eyes Verification Enforced</span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      <div className="flex -space-x-1.5">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-900 bg-amber-600/80 text-[10px] font-bold text-white">
                          AL
                        </span>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-900 bg-emerald-600/80 text-[10px] font-bold text-white">
                          RK
                        </span>
                      </div>
                      <span className="text-xs text-slate-300">
                        Approved <span className="text-slate-400">(2/2)</span>
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-rose-500/30 bg-[#231417]/90 p-3.5">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wide text-rose-400">
                      <span aria-hidden="true">⚠</span>
                      <span>EMERGENCY KILL SWITCH</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setKillSwitchArmed((prev) => !prev);
                          toggleKillSwitch();
                        }}
                        aria-pressed={!flagActive}
                        className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-950/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-rose-200 transition hover:border-rose-400/60"
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            flagActive
                              ? "bg-rose-500 shadow-[0_0_8px_#f43f5e]"
                              : "bg-amber-400 shadow-[0_0_8px_#fbbf24]"
                          }`}
                        />
                        <span>
                          {flagActive
                            ? killSwitchArmed
                              ? "ARMED / SYSTEM PROTECTED"
                              : "READY"
                            : "TRIGGERED • TRAFFIC 0%"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between sm:col-span-6">
                  <div className="grid grid-cols-2 divide-x divide-white/10 rounded-xl border border-white/8 bg-[#0d1514]/90 px-3 py-2">
                    <div className="pr-2">
                      <div className="flex items-center gap-1 font-mono text-sm font-bold text-white">
                        <span className="text-xs text-amber-300">✦</span>
                        <span>99.99%</span>
                      </div>
                      <div className="text-[10px] text-slate-400">Uptime</div>
                    </div>
                    <div className="pl-3">
                      <div className="font-mono text-sm font-bold text-emerald-400">&lt;1ms</div>
                      <div className="text-[10px] text-slate-400">Evaluation</div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-white/[0.07] bg-[#0c1413]/90 p-3">
                    <div className="text-[11px] font-semibold text-slate-200">
                      MurmurHash3 Evaluation Bucketing
                    </div>

                    <div className="mt-2 flex items-end gap-2">
                      <div className="flex h-26 flex-col justify-between font-mono text-[9px] text-slate-500">
                        <span>100%</span>
                        <span>75%</span>
                        <span>50%</span>
                        <span>25%</span>
                        <span>0%</span>
                      </div>

                      <svg
                        viewBox="0 0 210 120"
                        className="h-26 w-full overflow-visible"
                        role="img"
                        aria-label="MurmurHash3 Evaluation Bucketing distribution"
                      >
                        <defs>
                          <linearGradient id="emeraldBucketGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2bb673" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#2bb673" stopOpacity="0.02" />
                          </linearGradient>
                          <linearGradient id="amberBucketGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#d97706" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#d97706" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>

                        {gridLines.map((y) => (
                          <line
                            key={y}
                            x1="0"
                            y1={y}
                            x2="210"
                            y2={y}
                            stroke="rgba(148,163,184,0.14)"
                            strokeDasharray="2 3"
                            strokeWidth="1"
                          />
                        ))}

                        <path d={controlFill} fill="url(#emeraldBucketGrad)" />
                        <path d={controlLine} fill="none" stroke="#2bb673" strokeWidth="2" />

                        <path d={treatmentFill} fill="url(#amberBucketGrad)" />
                        <path d={treatmentLine} fill="none" stroke="#d97706" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="architecture" className="mt-24 border-t border-white/8 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                System Architecture • Project VarynT
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-white">
                Control Plane &amp; Zero-Hop Data Plane
              </h2>
            </div>
            <Link to="/dashboard" className="text-xs font-semibold text-emerald-400 transition hover:text-emerald-300">
              Open Live Dashboard →
            </Link>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {cards.map((card) => {
              const parts = card.codeText ? card.text.split(card.codeText) : [card.text];
              return (
                <div key={card.code} className="rounded-xl border border-white/8 bg-[#0f1816]/80 p-5 backdrop-blur-md">
                  <div className="font-mono text-xs text-emerald-400">{card.code}</div>
                  <h3 className="mt-1.5 text-base font-semibold text-white">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {card.codeText ? (
                      <>
                        {parts[0]}
                        <code className="text-slate-200">{card.codeText}</code>
                        {parts[1]}
                      </>
                    ) : (
                      card.text
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}