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
  Timer,
  CheckCircle2,
  Wrench,
  ListTodo,
  RotateCcw,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { MAINTENANCE_DATA } from "./Maintenancedata";

const STATUS_COLOR = {
  done: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Done" },
  "in-progress": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "In progress" },
  pending: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Pending" },
};

export default function Maintenance() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = MAINTENANCE_DATA[hostel];

  const statCards = [
    {
      label: "Complaint response time",
      icon: Timer,
      value: data.complaintResponseTime.value,
      unit: "average today",
      delta: data.complaintResponseTime.deltaLabel,
    },
    {
      label: "Repair completion time",
      icon: CheckCircle2,
      value: data.repairCompletionTime.value,
      unit: "average this week",
      delta: data.repairCompletionTime.deltaLabel,
    },
    {
      label: "Active repair duration",
      icon: Wrench,
      value: data.activeRepairDuration.value,
      unit: "average per open task",
      delta: data.activeRepairDuration.deltaLabel,
    },
    {
      label: "Pending maintenance tasks",
      icon: ListTodo,
      value: data.pendingTasks.value,
      unit: "open right now",
      delta: data.pendingTasks.deltaLabel,
    },
    {
      label: "Repeat maintenance visits",
      icon: RotateCcw,
      value: data.repeatVisits.value,
      unit: "same issue, repeat visit",
      delta: data.repeatVisits.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Maintenance analytics</h1>
        <p>Maintenance response and facility upkeep — {hostelLabel.toLowerCase()}.</p>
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

      <section className="panel" style={{ marginBottom: 16 }}>
        <div className="panel__head">
          <div>
            <h2>Complaint response time, this week</h2>
            <p>Average minutes to respond, by day</p>
          </div>
        </div>
        <div className="panel__chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.responseTrend} barGap={6}>
              <CartesianGrid vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="day"
                tick={{ fill: "#64748B", fontSize: 12, fontFamily: "IBM Plex Mono" }}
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
                cursor={{ fill: "rgba(247, 152, 58, 0.06)" }}
              />
              <Bar dataKey="minutes" fill="#F7983A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Maintenance tasks</h2>
            <p>All open and recently resolved tasks, hostel-wide</p>
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>Location</th>
                <th>Assigned to</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Logged</th>
              </tr>
            </thead>
            <tbody>
              {data.tasks.map((row, i) => {
                const color = STATUS_COLOR[row.status];
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{row.task}</td>
                    <td className="data-table__dim">{row.room}</td>
                    <td className="data-table__dim">{row.assignee}</td>
                    <td>
                      <span
                        className="status-pill-inline"
                        style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                      >
                        {color.label}
                      </span>
                    </td>
                    <td className="data-table__dim" style={{ textAlign: "right" }}>{row.logged}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}