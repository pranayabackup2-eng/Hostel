import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  Users,
  UserCheck,
  UserPlus,
  Building2,
  ShieldAlert,
  BadgeCheck,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";

const STATUS_COLOR = {
  done: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Done" },
  "in-progress": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "In progress" },
  pending: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Pending" },
};

export default function Dashboard() {
  const { hostel } = useHostel();
  const data = HOSTEL_DATA[hostel];

  const statCards = [
    {
      label: "Staff on duty",
      icon: UserCheck,
      value: data.staffOnDuty.value,
      unit: `of ${data.staffOnDuty.of} scheduled`,
      delta: data.staffOnDuty.deltaLabel,
    },
    {
      label: "Students present",
      icon: Users,
      value: data.studentsPresent.value,
      unit: `of ${data.studentsPresent.of} residents`,
      delta: data.studentsPresent.deltaLabel,
    },
    {
      label: "Visitor count",
      icon: UserPlus,
      value: data.visitorCount.value,
      unit: "today, hostel-wide",
      delta: data.visitorCount.deltaLabel,
    },
    {
      label: "Hostel occupancy",
      icon: Building2,
      value: `${data.hostelOccupancy.value}%`,
      unit: "beds occupied",
      delta: data.hostelOccupancy.deltaLabel,
    },
    {
      label: "Safety alerts",
      icon: ShieldAlert,
      value: data.safetyAlerts.value,
      unit: "open right now",
      delta: data.safetyAlerts.deltaLabel,
    },
    {
      label: "Compliance status",
      icon: BadgeCheck,
      value: `${data.complianceScore.value}%`,
      unit: "policy adherence",
      delta: data.complianceScore.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Main dashboard</h1>
        <p>Real-time overview of {data.label.toLowerCase()} workforce performance.</p>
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
              <h2>Entry / exit activity, through the day</h2>
              <p>Verified movements at hostel gate, hourly</p>
            </div>
            <div className="legend">
              <span className="legend__item">
                <i className="legend__dot legend__dot--teal" />
                Entries
              </span>
              <span className="legend__item">
                <i className="legend__dot legend__dot--faint" />
                Exits
              </span>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.entryExitTrend} barGap={6}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="time"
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
                <Bar dataKey="entries" fill="#F7983A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="exits" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Cleaning status</h2>
              <p>Housekeeping zones, current shift</p>
            </div>
          </div>
          <div className="status-list">
            {data.cleaningStatus.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <div className="status-list__row" key={row.zone}>
                  <span className="status-list__label">{row.zone}</span>
                  <span
                    className="status-pill-inline"
                    style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                  >
                    {color.label}
                  </span>
                  <span className="status-list__time">{row.updated}</span>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Maintenance status</h2>
            <p>Open and recently resolved tasks, hostel-wide</p>
          </div>
        </div>
        <div className="status-list">
          {data.maintenanceStatus.map((row) => {
            const color = STATUS_COLOR[row.status];
            return (
              <div className="status-list__row" key={row.task}>
                <span className="status-list__label">{row.task}</span>
                <span
                  className="status-pill-inline"
                  style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                >
                  {color.label}
                </span>
                <span className="status-list__time">{row.updated}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}