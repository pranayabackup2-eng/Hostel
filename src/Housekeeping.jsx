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
  Clock3,
  Droplets,
  Sofa,
  Activity,
  Coffee,
  Map,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { HOUSEKEEPING_DATA } from "./Housekeepingdata";

const STATUS_COLOR = {
  done: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Done" },
  "in-progress": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "In progress" },
  pending: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Pending" },
};

export default function Housekeeping() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = HOUSEKEEPING_DATA[hostel];

  const statCards = [
    {
      label: "Floor cleaning duration",
      icon: Clock3,
      value: data.floorCleaningDuration.value,
      unit: "average per floor",
      delta: data.floorCleaningDuration.deltaLabel,
    },
    {
      label: "Washroom cleaning duration",
      icon: Droplets,
      value: data.washroomCleaningDuration.value,
      unit: "average per washroom",
      delta: data.washroomCleaningDuration.deltaLabel,
    },
    {
      label: "Common area cleaning time",
      icon: Sofa,
      value: data.commonAreaCleaningTime.value,
      unit: "average per area",
      delta: data.commonAreaCleaningTime.deltaLabel,
    },
    {
      label: "Active working time",
      icon: Activity,
      value: data.activeWorkingTime.value,
      unit: "this shift",
      delta: data.activeWorkingTime.deltaLabel,
    },
    {
      label: "Idle time",
      icon: Coffee,
      value: data.idleTime.value,
      unit: "this shift",
      delta: data.idleTime.deltaLabel,
    },
    {
      label: "Cleaning route coverage",
      icon: Map,
      value: `${data.routeCoverage.value}%`,
      unit: "of assigned route",
      delta: data.routeCoverage.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Housekeeping analytics</h1>
        <p>Housekeeping efficiency across hostel facilities — {hostelLabel.toLowerCase()}.</p>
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
              <h2>Active vs. idle time, by staff member</h2>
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
              <BarChart data={data.activeIdleByStaff} barGap={6}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="name"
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
              <h2>Cleaning route coverage</h2>
              <p>By zone, current shift</p>
            </div>
          </div>
          <div className="coverage-list">
            {data.zoneCoverage.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <div className="coverage-list__row" key={row.zone}>
                  <div className="coverage-list__top">
                    <span className="coverage-list__label">{row.zone}</span>
                    <span
                      className="status-pill-inline"
                      style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                    >
                      {color.label}
                    </span>
                  </div>
                  <div className="coverage-bar">
                    <div className="coverage-bar__fill" style={{ width: `${row.coverage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>
    </>
  );
}