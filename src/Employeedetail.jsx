import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, ShieldCheck } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useHostel } from "./HostelContext";
import {
  STAFF_DATA,
  generateActivityTrend,
  generateAssignedTasks,
  generateMovementHistory,
  generateAlerts,
} from "./Staffdata";

const LEVEL_COLOR = {
  high: "#DC2626",
  medium: "#F7983A",
  low: "#64748B",
};

export default function EmployeeDetail() {
  const { id } = useParams();
  const { hostel } = useHostel();
  const roster = STAFF_DATA[hostel];
  const employee = roster.find((m) => m.id === id) || STAFF_DATA.boys.find((m) => m.id === id) || STAFF_DATA.girls.find((m) => m.id === id);

  const trend = useMemo(() => (employee ? generateActivityTrend(employee) : []), [employee]);
  const tasks = useMemo(() => (employee ? generateAssignedTasks(employee) : []), [employee]);
  const movement = useMemo(() => (employee ? generateMovementHistory(employee) : []), [employee]);
  const alerts = useMemo(() => (employee ? generateAlerts(employee) : []), [employee]);

  if (!employee) {
    return (
      <>
        <div className="content__heading">
          <h1>Employee not found</h1>
        </div>
        <Link to="/staff" className="stat-card__delta" style={{ display: "inline-block" }}>
          Back to staff roles
        </Link>
      </>
    );
  }

  const avgActive = Math.round(trend.reduce((sum, d) => sum + d.activePct, 0) / trend.length);

  return (
    <>
      <Link
        to="/staff"
        className="stat-card__helper"
        style={{ display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 18, textDecoration: "none" }}
      >
        <ArrowLeft size={14} /> Back to staff roles
      </Link>

      <div className="content__heading">
        <h1>{employee.name}</h1>
        <p>
          {employee.role} — {employee.dept} · {employee.employeeId}
        </p>
      </div>

      <section className="stat-grid">
        <article className="stat-card">
          <div className="stat-card__top">
            <span className="stat-card__label">Current status</span>
            <Clock size={16} />
          </div>
          <div className="stat-card__value" style={{ fontSize: 20, textTransform: "capitalize" }}>
            {employee.status}
          </div>
          <p className="stat-card__helper">Live shift status</p>
        </article>

        <article className="stat-card">
          <div className="stat-card__top">
            <span className="stat-card__label">Shift attendance</span>
            <Calendar size={16} />
          </div>
          <div className="stat-card__value" style={{ fontSize: 16 }}>
            {employee.scheduledShift}
          </div>
          <p className="stat-card__helper">Clocked in {employee.actualClockIn}</p>
        </article>

        <article className="stat-card">
          <div className="stat-card__top">
            <span className="stat-card__label">Compliance score</span>
            <ShieldCheck size={16} />
          </div>
          <div className="stat-card__value">{employee.complianceScore}%</div>
          <p className="stat-card__helper">Uniform, PPE & zone rules followed</p>
        </article>

        <article className="stat-card">
          <div className="stat-card__top">
            <span className="stat-card__label">Active % this week</span>
          </div>
          <div className="stat-card__value">{avgActive}%</div>
          <p className="stat-card__helper">7-day average</p>
        </article>
      </section>

      <section className="panel-grid">
        <article className="panel panel--wide">
          <div className="panel__head">
            <div>
              <h2>Active % by day</h2>
              <p>Last 7 days</p>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="label" tick={{ fill: "#64748B", fontSize: 11, fontFamily: "IBM Plex Mono" }} axisLine={{ stroke: "#E2E8F0" }} tickLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 11, fontFamily: "IBM Plex Mono" }} axisLine={false} tickLine={false} width={32} />
                <Tooltip
                  contentStyle={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: 8, fontFamily: "Inter", fontSize: 13 }}
                  cursor={{ fill: "rgba(247, 152, 58, 0.06)" }}
                />
                <Bar dataKey="activePct" fill="#F7983A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Assigned tasks</h2>
              <p>Completed vs. target, today</p>
            </div>
          </div>
          <div className="coverage-list">
            {tasks.map((row) => (
              <div className="coverage-list__row" key={row.task}>
                <div className="coverage-list__top">
                  <span className="coverage-list__label">{row.task}</span>
                  <span style={{ fontSize: 12.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                    {row.completed}/{row.target}
                  </span>
                </div>
                <div className="coverage-bar">
                  <div className="coverage-bar__fill" style={{ width: `${Math.min(100, (row.completed / row.target) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel-grid">
        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Movement history</h2>
              <p>Zones visited today</p>
            </div>
          </div>
          <div className="status-list">
            {movement.map((row, i) => (
              <div className="status-list__row" key={i}>
                <span className="status-list__label">{row.zone}</span>
                <span className="status-list__time">{row.time}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Alerts &amp; compliance events</h2>
              <p>Flagged events, most recent first</p>
            </div>
          </div>
          <div className="alert-feed">
            {alerts.length === 0 ? (
              <p className="stat-card__helper">No flagged events this week.</p>
            ) : (
              alerts.map((alert, i) => (
                <div className="alert-feed__row" key={i}>
                  <span className="alert-feed__dot" style={{ background: LEVEL_COLOR[alert.level] }} />
                  <div className="alert-feed__text">
                    <div className="alert-feed__title">{alert.type}</div>
                    <div className="alert-feed__detail">{alert.detail}</div>
                  </div>
                  <span className="alert-feed__time">{alert.timeLabel}</span>
                </div>
              ))
            )}
          </div>
        </article>
      </section>
    </>
  );
}