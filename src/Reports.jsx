import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  ClipboardList,
  ShieldCheck,
  SprayCan,
  Wrench,
  Download,
  FileText,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { REPORTS_DATA } from "./Reportsdata";

const REPORT_TYPES = [
  {
    name: "Weekly operations summary",
    description: "All departments, key metrics for the week",
    icon: ClipboardList,
    lastGenerated: "Jul 14, 2026",
  },
  {
    name: "Security trends report",
    description: "Entry verification, unauthorized entry, late-night activity",
    icon: ShieldCheck,
    lastGenerated: "Jul 5, 2026",
  },
  {
    name: "Housekeeping performance",
    description: "Cleaning duration, coverage, active time",
    icon: SprayCan,
    lastGenerated: "Jul 3, 2026",
  },
  {
    name: "Maintenance performance",
    description: "Response time, repair completion, pending tasks",
    icon: Wrench,
    lastGenerated: "Jul 2, 2026",
  },
];

export default function Reports() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = REPORTS_DATA[hostel];

  return (
    <>
      <div className="content__heading">
        <h1>Reports &amp; analytics</h1>
        <p>Department-wise summaries and exportable analytics — {hostelLabel.toLowerCase()}.</p>
      </div>

      <section className="report-grid">
        {REPORT_TYPES.map((report) => (
          <article className="report-card" key={report.name}>
            <div className="report-card__icon">
              <report.icon size={18} strokeWidth={2} />
            </div>
            <div className="report-card__body">
              <div className="report-card__name">{report.name}</div>
              <p className="report-card__desc">{report.description}</p>
              <span className="report-card__meta">Last generated {report.lastGenerated}</span>
            </div>
            <button className="report-card__btn" type="button">
              Generate
            </button>
          </article>
        ))}
      </section>

      <section className="panel" style={{ marginBottom: 16 }}>
        <div className="panel__head">
          <div>
            <h2>Safety violations &amp; compliance, last 4 weeks</h2>
            <p>Weekly violation count against compliance score</p>
          </div>
        </div>
        <div className="panel__chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.weeklyTrend}>
              <defs>
                <linearGradient id="violationFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#DC2626" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="week"
                tick={{ fill: "#64748B", fontSize: 11, fontFamily: "IBM Plex Mono" }}
                axisLine={{ stroke: "#E2E8F0" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }}
                axisLine={false}
                tickLine={false}
                width={30}
              />
              <Tooltip
                contentStyle={{
                  background: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: 8,
                  fontFamily: "Inter",
                  fontSize: 13,
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                }}
              />
              <Area type="monotone" dataKey="violations" stroke="#DC2626" strokeWidth={2} fill="url(#violationFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Report history</h2>
            <p>Previously generated reports, available to download</p>
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Report</th>
                <th>Range</th>
                <th>Generated</th>
                <th>Format</th>
                <th style={{ textAlign: "right" }}></th>
              </tr>
            </thead>
            <tbody>
              {data.reportHistory.map((row, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      <FileText size={15} strokeWidth={2} style={{ color: "var(--text-faint)" }} />
                      {row.name}
                    </span>
                  </td>
                  <td className="data-table__dim">{row.range}</td>
                  <td className="data-table__dim">{row.generated}</td>
                  <td className="data-table__dim">{row.format}</td>
                  <td style={{ textAlign: "right" }}>
                    <button
                      type="button"
                      aria-label={`Download ${row.name}`}
                      style={{
                        border: "1px solid var(--border)",
                        background: "var(--panel)",
                        color: "var(--text-dim)",
                        width: 30,
                        height: 30,
                        borderRadius: 7,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Download size={14} strokeWidth={2} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}