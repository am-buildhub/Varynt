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
import "../Dashboard.css";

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
  return (
    <section>
      <h2>
        {secondary ? <ChartNoAxesColumn /> : <TrendingUp />}
        {title}
      </h2>
      <div className="numbers">
        {[
          "Control",
          "Treatment A",
          secondary ? "Lift" : "Relative Lift",
          "P-Value",
        ].map((label, i) => (
          <div key={label}>
            {label}
            <strong
              className={i === 3 && secondary ? "gold" : i > 1 ? "green" : ""}
            >
              {values[i]}
            </strong>
          </div>
        ))}
      </div>
      <footer>
        {secondary ? (
          "Significant · Welch’s T-Test"
        ) : (
          <span>Statistically Significant · 99.9% Confidence</span>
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
const colors = ["#829bb8", "#52ba8c"];
function Conversion() {
  const [point, setPoint] = useState(null);
  const x = (i) => 36 + i * 58;
  const y = (v) => 153 - v * 14.4;
  return (
    <section>
      <div className="between">
        <h2>Interactive Conversion Rate</h2>
        <small>
          {point === null ? "" : point * 2 + "/20 · "}
          <b>●</b> Control {point !== null && series[0][point] + "%"}　
          <b className="green">●</b> Treatment A{" "}
          {point !== null && series[1][point] + "%"}
        </small>
      </div>
      <svg
        viewBox="0 0 580 174"
        aria-label="Conversion rate by interval"
        onMouseLeave={() => setPoint(null)}
      >
        {[0, 2.5, 5, 7.5, 10].map((v) => (
          <g key={v}>
            <path d={"M36 " + y(v) + "H558"} />
            <text x="30" y={y(v) + 4} textAnchor="end">
              {v}%
            </text>
          </g>
        ))}
        {series[0].map((_, i) => (
          <g key={i}>
            <path d={"M" + x(i) + " 9V153"} />
            {i > 0 && (
              <text x={x(i)} y="170">
                {i * 2}/20
              </text>
            )}
          </g>
        ))}
        {series.map((s, j) => {
          const points = (scale) =>
            s.map((v, i) => [x(i), y(v * scale)].join(","));
          return (
            <g key={j} fill={colors[j]}>
              <polygon
                opacity=".14"
                points={[...points(0.88), ...points(1.12).reverse()].join(" ")}
              />
              <polyline
                fill="none"
                stroke={colors[j]}
                strokeWidth="1.8"
                points={points(1).join(" ")}
              />
              {s.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r={point === i ? 6 : 3.4} />
              ))}
            </g>
          );
        })}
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
    <section>
      <h2>Lift Distribution &amp; Confidence Interval</h2>
      <svg
        viewBox="0 0 580 174"
        aria-label="Illustrative lift curve, 95% interval from 10.2 to 18.4 percent"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <path d={"M" + (14 + i * 69) + " 9V153"} />
            <text x={14 + i * 69} y="170">
              {i * 5 - 10}%
            </text>
          </g>
        ))}
        <polyline points={curve.join(" ")} fill="#42aa8119" stroke="#335565" />
        <text
          x="350"
          y="48"
          style={{ fill: colors[1], fontSize: 15, fontWeight: 700 }}
        >
          +14.33% lift
        </text>
        <text x="350" y="65">
          [95% CI: +10.2% to +18.4%]
        </text>
        <line
          x1="293"
          x2="406"
          y1="85"
          y2="85"
          stroke={colors[1]}
          strokeWidth="2"
        />
        {[293, 406].map((x) => (
          <line key={x} x1={x} x2={x} y1="78" y2="92" stroke={colors[1]} />
        ))}
        <circle cx="350" cy="85" r="5" fill={colors[1]} />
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
    <main className="varynt">
      <header className="between">
        <div>
          <h1>
            Experimentation Analytics{" "}
            <span className={paused ? "gold" : ""} aria-live="polite">
              ● {status}
            </span>
          </h1>
          Experimentation　›　{name}　›　Analytics
        </div>
        <div className="actions">
          <button onClick={() => exportReport(status)}>
            <Download />
            Export Report
          </button>
          <button onClick={() => setTime(new Date().toLocaleTimeString())}>
            <RefreshCw />
            Refresh Data
          </button>
          {!promoted && (
            <button
              className="pause"
              onClick={() => setStatus(paused ? "Live Running" : "Paused")}
            >
              {paused ? <Play /> : <Pause />}
              {paused ? "Resume" : "Pause"} Experiment
            </button>
          )}
        </div>
      </header>
      <section className="meta">
        {meta.map(([Icon, label, value, note]) => (
          <div key={label}>
            <Icon /> {label}
            <strong>{value}</strong>
            <small>{note}</small>
          </div>
        ))}
      </section>
      <div className="metrics">
        <Metric
          title="Primary Metric: Checkout Conversion Rate"
          values={["3.42%", "3.91%", "↑ +14.33%", "p < 0.001"]}
        />
        <Metric
          secondary
          title="Secondary Metric: Average Order Value ($)"
          values={["$84.50", "$89.20", "+5.56%", "p = 0.024"]}
        />
        <section>
          <h2>
            <ChartPie />
            Exposure Distribution
          </h2>
          <div className="bar" />
          <div className="between">
            <div>
              <strong>50.02%</strong>Treatment A
            </div>
            <div style={{ textAlign: "right" }}>
              <strong>49.98%</strong>Control
            </div>
          </div>
          <footer>
            10,000 basis points bucketing check · Uniform distribution
          </footer>
        </section>
      </div>
      <div className="charts">
        <Conversion />
        <Lift />
      </div>
      <section>
        <h2>Breakdown of Variations</h2>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {row.map((v, j) => (
                    <td key={j} className={i && j > 3 ? "green" : ""}>
                      {v}
                    </td>
                  ))}
                  <td>
                    {i === 0 ? (
                      <span className="base">Baseline</span>
                    ) : (
                      <button
                        disabled={promoted || paused}
                        className="promote"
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
      <small aria-live="polite">
        VarynT · Demo data · Illustrative charts and statistics{" "}
        {time && " · Snapshot checked at " + time + " · No new events"}{" "}
        {promoted && " · Future traffic goes to Treatment A. Reload to reset."}
      </small>
    </main>
  );
}