import React, { useState } from "react";
import {
  Download,
  RefreshCw,
  Pause,
  Play,
  FlaskConical,
  Users,
  FileText,
  ChartNoAxesColumn,
  TrendingUp,
  ChartPie,
} from "lucide-react";

const name = "checkout_v2_instant_refund";
const columns = [
  "Variation",
  "Unique Users",
  "Conversions",
  "Conversion Rate",
  "Relative Lift",
  "P-Value",
  "Confidence",
  "Action",
];
const rows = [
  ["Control (Baseline)", "124,050", "4,242", "3.42%", "—", "—", "—"],
  [
    "Treatment A (Instant Refund)",
    "124,052",
    "4,850",
    "3.91%",
    "+14.33%",
    "< 0.001",
    "99.9% (Winning)",
  ],
];

/* ---------- shared Tailwind class strings ---------- */
const card = "min-w-0 rounded-xl border border-border bg-surface p-5 lg:p-6";
const cardTitle = "flex items-center gap-2 text-base font-semibold text-foreground";
const btnBase =
  "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors disabled:cursor-default disabled:opacity-60";
const btnDefault = "border-border text-foreground hover:bg-surface-elevated";
const btnDanger =
  "border-destructive/60 text-destructive-light hover:bg-destructive/10";
const pill = "rounded-full px-2 py-0.5 text-[11px] font-normal";
const tick = { className: "fill-muted-foreground", fontSize: 10 };

// Control = muted slate, Treatment = green (both from the theme)
const styles = [
  {
    text: "text-muted-foreground",
    fill: "fill-muted-foreground",
    stroke: "stroke-muted-foreground",
  },
  {
    text: "text-success-light",
    fill: "fill-success-light",
    stroke: "stroke-success-light",
  },
];

function exportReport(status) {
  const data = [
    [name, status, "Demo data"],
    columns.slice(0, -1),
    ...rows,
    ["Average order value", "$84.50", "$89.20", "5.56% lift", "p = 0.024"],
  ];
  const csv = data
    .map((row) => row.map((value) => '"' + value + '"').join(","))
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function Metric({ title, values, secondary = false }) {
  const valueColor = (i) =>
    i === 3 && secondary
      ? "text-warning-light"
      : i > 1
        ? "text-success-light"
        : "text-foreground";

  return (
    <section className={card}>
      <h2 className={cardTitle}>
        {secondary ? (
          <ChartNoAxesColumn className="size-4" />
        ) : (
          <TrendingUp className="size-4" />
        )}
        {title}
      </h2>

      <div className="my-4 flex flex-wrap items-center justify-between gap-2">
        {[
          "Control",
          "Treatment A",
          secondary ? "Lift" : "Relative Lift",
          "P-Value",
        ].map((label, i) => (
          <div key={label} className="text-sm">
            {label}
            <strong
              className={`mt-0.5 block text-xl font-semibold tracking-tight lg:text-2xl ${valueColor(i)}`}
            >
              {values[i]}
            </strong>
          </div>
        ))}
      </div>

      <footer className="border-t border-border pt-3 text-sm">
        {secondary ? (
          "Significant · Welch’s T-Test"
        ) : (
          <span className={`${pill} bg-success/20 text-success-light`}>
            Statistically Significant · 99.9% Confidence
          </span>
        )}
      </footer>
    </section>
  );
}

// Illustrative interval rates and shaded bands from the design.
const series = [
  [0, 1, 2, 2.9, 3.6, 4.2, 4.9, 5.6, 6.1, 6.5],
  [0, 1.4, 2.7, 3.8, 4.7, 5.6, 6.5, 7.3, 8, 8.5],
];

function Conversion() {
  const [point, setPoint] = useState(null);
  const x = (i) => 36 + i * 58;
  const y = (v) => 153 - v * 14.4;

  return (
    <section className={card}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={cardTitle}>Interactive Conversion Rate</h2>
        <small className="flex flex-wrap items-center gap-x-3 text-xs">
          {point !== null && <span>{point * 2}/20</span>}
          <span>
            <b className={styles[0].text}>●</b> Control{" "}
            {point !== null && series[0][point] + "%"}
          </span>
          <span>
            <b className={styles[1].text}>●</b> Treatment A{" "}
            {point !== null && series[1][point] + "%"}
          </span>
        </small>
      </div>

      <svg
        viewBox="0 0 580 174"
        aria-label="Conversion rate by interval"
        onMouseLeave={() => setPoint(null)}
        className="mt-3 block w-full"
      >
        {/* horizontal grid + y labels */}
        {[0, 2.5, 5, 7.5, 10].map((v) => (
          <g key={v}>
            <path
              d={"M36 " + y(v) + "H558"}
              fill="none"
              strokeDasharray="2 3"
              className="stroke-border"
            />
            <text x="30" y={y(v) + 4} textAnchor="end" {...tick}>
              {v}%
            </text>
          </g>
        ))}

        {/* vertical grid + x labels */}
        {series[0].map((_, i) => (
          <g key={i}>
            <path
              d={"M" + x(i) + " 9V153"}
              fill="none"
              strokeDasharray="2 3"
              className="stroke-border"
            />
            {i > 0 && (
              <text x={x(i)} y="170" textAnchor="middle" {...tick}>
                {i * 2}/20
              </text>
            )}
          </g>
        ))}

        {/* lines, bands and dots */}
        {series.map((s, j) => {
          const points = (scale) =>
            s.map((v, i) => [x(i), y(v * scale)].join(","));
          return (
            <g key={j} className={styles[j].fill}>
              <polygon
                opacity=".14"
                points={[...points(0.88), ...points(1.12).reverse()].join(" ")}
              />
              <polyline
                fill="none"
                strokeWidth="1.8"
                className={styles[j].stroke}
                points={points(1).join(" ")}
              />
              {s.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r={point === i ? 6 : 3.4} />
              ))}
            </g>
          );
        })}

        {/* invisible hover / focus areas */}
        {series[0].map((_, i) => (
          <rect
            key={i}
            tabIndex="0"
            aria-label={
              "Interval " +
              i * 2 +
              " of 20, control " +
              series[0][i] +
              "%, treatment " +
              series[1][i] +
              "%"
            }
            onFocus={() => setPoint(i)}
            onBlur={() => setPoint(null)}
            onPointerEnter={() => setPoint(i)}
            onClick={() => setPoint(i)}
            x={x(i) - 29}
            width="58"
            height="155"
            fill="transparent"
          />
        ))}
      </svg>
    </section>
  );
}

function Lift() {
  const curve = Array.from({ length: 201 }, (_, i) => {
    const v = i / 5 - 10;
    return [
      14 + i * 2.76,
      153 - 141 * Math.exp(-0.5 * ((v - 14.33) / 4.8) ** 2),
    ].join(",");
  });

  return (
    <section className={card}>
      <h2 className={cardTitle}>Lift Distribution &amp; Confidence Interval</h2>
      <svg
        viewBox="0 0 580 174"
        aria-label="Illustrative lift curve, 95% interval from 10.2 to 18.4 percent"
        className="mt-3 block w-full"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <path
              d={"M" + (14 + i * 69) + " 9V153"}
              fill="none"
              strokeDasharray="2 3"
              className="stroke-border"
            />
            <text x={14 + i * 69} y="170" textAnchor="middle" {...tick}>
              {i * 5 - 10}%
            </text>
          </g>
        ))}

        <polyline
          points={curve.join(" ")}
          className="fill-success-light/10 stroke-success-light/40"
        />

        <text
          x="350"
          y="48"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          className="fill-success-light"
        >
          +14.33% lift
        </text>
        <text x="350" y="65" textAnchor="middle" {...tick}>
          [95% CI: +10.2% to +18.4%]
        </text>

        <line
          x1="293"
          x2="406"
          y1="85"
          y2="85"
          strokeWidth="2"
          className="stroke-success-light"
        />
        {[293, 406].map((cx) => (
          <line
            key={cx}
            x1={cx}
            x2={cx}
            y1="78"
            y2="92"
            className="stroke-success-light"
          />
        ))}
        <circle cx="350" cy="85" r="5" className="fill-success-light" />
      </svg>
    </section>
  );
}

export default function Dashboard() {
  const [status, setStatus] = useState("Live Running");
  const [time, setTime] = useState("");
  const paused = status === "Paused",
    promoted = status === "Promoted";

  const meta = [
    [
      FlaskConical,
      "Experiment Name",
      name,
      (promoted ? "100% Treatment A" : paused ? "Paused" : "Running") +
        " · 14 Days Active · 4-Eyes Approved",
    ],
    [
      Users,
      "Audience",
      "All Users (Enterprise, Pro, Free)",
      "Target: 10,000 bps · Segment: Global",
    ],
    [
      FileText,
      "Methodology",
      "Two-Proportion Z-Test (Conversion) & Welch’s T-Test (Order Value)",
      "Confidence Threshold: 95% · Two-Tailed",
    ],
    [
      ChartNoAxesColumn,
      "Total Sample Size",
      "248,102 users",
      "Control: 124,050 · Treatment A: 124,052",
    ],
  ];

  return (
    <main className="mx-auto grid min-h-screen max-w-[1800px] grid-cols-1 gap-5 bg-background p-4 font-sans text-sm text-muted-foreground lg:gap-6 lg:p-6">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="mb-1 flex flex-wrap items-center gap-2 text-2xl font-bold leading-tight tracking-tight text-foreground">
            Experimentation Analytics
            <span
              aria-live="polite"
              className={`${pill} ${
                paused
                  ? "bg-warning/20 text-warning-light"
                  : "bg-success/20 text-success-light"
              }`}
            >
              ● {status}
            </span>
          </h1>
          <nav className="flex flex-wrap items-center gap-2 text-sm">
            <span>Experimentation</span>
            <span>›</span>
            <span>{name}</span>
            <span>›</span>
            <span>Analytics</span>
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button className={`${btnBase} ${btnDefault}`} onClick={() => exportReport(status)}>
            <Download className="size-4" />
            Export Report
          </button>
          <button
            className={`${btnBase} ${btnDefault}`}
            onClick={() => setTime(new Date().toLocaleTimeString())}
          >
            <RefreshCw className="size-4" />
            Refresh Data
          </button>
          {!promoted && (
            <button
              className={`${btnBase} ${btnDanger}`}
              onClick={() => setStatus(paused ? "Live Running" : "Paused")}
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
              {paused ? "Resume" : "Pause"} Experiment
            </button>
          )}
        </div>
      </header>

      {/* Meta: 4 columns on large screens */}
      <section className={card}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map(([Icon, label, value, note], i) => (
            <div key={label} className="min-w-0">
              <div className="flex items-center gap-1.5">
                <Icon className={`size-4 ${i === 0 ? "text-success-light" : ""}`} />
                {label}
              </div>
              <strong
                className={`my-1 block break-words font-semibold text-foreground ${
                  i === 0 || i === 3 ? "text-lg" : "text-base"
                }`}
              >
                {value}
              </strong>
              <small className="text-xs">{note}</small>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics: 3 columns on large screens */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <Metric
          title="Primary Metric: Checkout Conversion Rate"
          values={["3.42%", "3.91%", "↑ +14.33%", "p < 0.001"]}
        />
        <Metric
          secondary
          title="Secondary Metric: Average Order Value ($)"
          values={["$84.50", "$89.20", "+5.56%", "p = 0.024"]}
        />

        <section className={`${card} md:col-span-2 lg:col-span-1`}>
          <h2 className={cardTitle}>
            <ChartPie className="size-4" />
            Exposure Distribution
          </h2>

          <div className="mb-1 mt-4 flex h-2 overflow-hidden rounded-full">
            <div className="bg-success" style={{ width: "50.02%" }} />
            <div className="flex-1 bg-surface-elevated" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div>
              <strong className="block text-base font-semibold text-foreground">
                50.02%
              </strong>
              Treatment A
            </div>
            <div className="text-right">
              <strong className="block text-base font-semibold text-foreground">
                49.98%
              </strong>
              Control
            </div>
          </div>

          <footer className="mt-3 border-t border-border pt-3 text-sm">
            10,000 basis points bucketing check · Uniform distribution
          </footer>
        </section>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
        <Conversion />
        <Lift />
      </div>

      {/* Table */}
      <section className={card}>
        <h2 className={cardTitle}>Breakdown of Variations</h2>
        <div className="overflow-x-auto">
          <table className="mt-4 w-full border-collapse whitespace-nowrap text-sm text-foreground">
            <thead>
              <tr>
                {columns.map((c) => (
                  <th
                    key={c}
                    className="border-b border-border bg-surface-elevated p-3 text-left font-medium"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {row.map((v, j) => (
                    <td
                      key={j}
                      className={`border-b border-border p-3 text-left ${
                        i && j > 3 ? "text-success-light" : ""
                      }`}
                    >
                      {v}
                    </td>
                  ))}
                  <td className="border-b border-border p-3 text-left">
                    {i === 0 ? (
                      <span className={`${pill} bg-surface-elevated text-foreground`}>
                        Baseline
                      </span>
                    ) : (
                      <button
                        disabled={promoted || paused}
                        className="rounded-md bg-success px-3 py-1.5 text-sm font-medium text-success-foreground transition-colors hover:bg-success-hover disabled:cursor-default disabled:opacity-60"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Promote Treatment A to 100% of future demo traffic? Historical results stay unchanged.",
                            )
                          )
                            setStatus("Promoted");
                        }}
                      >
                        {promoted ? "Promoted to 100%" : "Promote to 100%"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <small aria-live="polite" className="text-xs">
        VarynT · Demo data · Illustrative charts and statistics{" "}
        {time && " · Snapshot checked at " + time + " · No new events"}{" "}
        {promoted && " · Future traffic goes to Treatment A. Reload to reset."}
      </small>
    </main>
  );
}