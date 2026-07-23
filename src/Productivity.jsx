import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Activity,
  Coffee,
  Timer,
  Smartphone,
  MapPin,
  CheckSquare,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { PRODUCTIVITY_DATA } from "./Productivitydata";

export default function Productivity() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = PRODUCTIVITY_DATA[hostel];

  const statCards = [
    {
      label: "Active time",
      icon: Activity,
      value: data.activeTime.value,
      unit: "of shift hours",
      delta: data.activeTime.deltaLabel,
    },
    {
      label: "Idle time",
      icon: Coffee,
      value: data.idleTime.value,
      unit: "of shift hours",
      delta: data.idleTime.deltaLabel,
    },
    {
      label: "Break duration",
      icon: Timer,
      value: data.breakDuration.value,
      unit: "average today",
      delta: data.breakDuration.deltaLabel,
    },
    {
      label: "Phone usage duration",
      icon: Smartphone,
      value: data.phoneUsageDuration.value,
      unit: "average today",
      delta: data.phoneUsageDuration.deltaLabel,
    },
    {
      label: "Zone occupancy time",
      icon: MapPin,
      value: data.zoneOccupancyTime.value,
      unit: "in assigned zone",
      delta: data.zoneOccupancyTime.deltaLabel,
    },
    {
      label: "Task completion count",
      icon: CheckSquare,
      value: data.taskCompletionCount.value,
      unit: "tasks completed today",
      delta: data.taskCompletionCount.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Workforce productivity analytics</h1>
        <p>Employee productivity across departments — {hostelLabel.toLowerCase()}.</p>
      </div>

      <section className="stat-grid">
        {statCards.map((card) => (
          <article className="stat-card" key={card.label}>
            <div className="stat-card__top">
              <span className="stat-card__label">{card.label}</span>
              <card.icon size={16} strokeWidth={2} />
            </div>
            <div className="stat-card__value">{card.value}</div>
            <p className="stat-card__helper">{card.unit}</p>
            <div className="stat-card__meta">
              <span className="stat-card__delta">{card.delta}</span>
            </div>
          </article>
        ))}
      </section>

      <section className="panel-grid">
        <article className="panel panel--wide">
          <div className="panel__head">
            <div>
              <h2>Active vs. idle time, by department</h2>
              <p>Minutes detected today</p>
            </div>
            <div className="legend">
              <span className="legend__item">
                <i className="legend__dot legend__dot--teal" />
                Active
              </span>
              <span className="legend__item">
                <i className="legend__dot legend__dot--faint" />
                Idle
              </span>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.activeIdleByDept} barGap={6}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="dept"
                  tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }}
                  axisLine={{ stroke: "#E2E8F0" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }}
                  axisLine={false}
                  tickLine={false}
                  width={36}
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
                  cursor={{ fill: "rgba(247, 152, 58, 0.06)" }}
                />
                <Bar dataKey="idle" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="active" fill="#F7983A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Task completion</h2>
              <p>Completed vs. target, per staff</p>
            </div>
          </div>
          <div className="coverage-list">
            {data.taskCompletion.map((row) => (
              <div className="coverage-list__row" key={row.name}>
                <div className="coverage-list__top">
                  <span className="coverage-list__label">
                    {row.name} <span style={{ color: "var(--text-faint)" }}>· {row.role}</span>
                  </span>
                  <span style={{ fontSize: 12.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                    {row.tasksCompleted}/{row.target}
                  </span>
                </div>
                <div className="coverage-bar">
                  <div
                    className="coverage-bar__fill"
                    style={{ width: `${Math.min(100, (row.tasksCompleted / row.target) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>
    </>
  );
}