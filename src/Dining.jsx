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
  Hourglass,
  Users2,
  UtensilsCrossed,
  Timer,
  Armchair,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { DINING_DATA } from "./Diningdata";

const STATUS_COLOR = {
  open: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Open" },
  closed: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Closed" },
};

export default function Dining() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = DINING_DATA[hostel];

  const statCards = [
    {
      label: "Student waiting time",
      icon: Hourglass,
      value: data.studentWaitingTime.value,
      unit: "average today",
      delta: data.studentWaitingTime.deltaLabel,
    },
    {
      label: "Queue length",
      icon: Users2,
      value: data.queueLength.value,
      unit: "students, current",
      delta: data.queueLength.deltaLabel,
    },
    {
      label: "Counter availability",
      icon: UtensilsCrossed,
      value: `${data.counterAvailability.value}/${data.counterAvailability.of}`,
      unit: "counters open",
      delta: data.counterAvailability.deltaLabel,
    },
    {
      label: "Serving time",
      icon: Timer,
      value: data.servingTime.value,
      unit: "average today",
      delta: data.servingTime.deltaLabel,
    },
    {
      label: "Dining hall occupancy",
      icon: Armchair,
      value: `${data.diningHallOccupancy.value}%`,
      unit: "seats filled, current",
      delta: data.diningHallOccupancy.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Mess & dining analytics</h1>
        <p>Dining operations and staff efficiency — {hostelLabel.toLowerCase()}.</p>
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
              <h2>Waiting time & queue length, by meal</h2>
              <p>Minutes waited and peak queue size, per meal service</p>
            </div>
            <div className="legend">
              <span className="legend__item">
                <i className="legend__dot legend__dot--teal" />
                Waiting (min)
              </span>
              <span className="legend__item">
                <i className="legend__dot legend__dot--faint" />
                Queue length
              </span>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.mealTrend} barGap={6}>
                <CartesianGrid vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="meal"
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
                <Bar dataKey="queueLength" fill="#E2E8F0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="waitingMin" fill="#F7983A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Counter status</h2>
              <p>Live queue per counter</p>
            </div>
          </div>
          <div className="status-list">
            {data.counters.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <div className="status-list__row" key={row.name}>
                  <span className="status-list__label">{row.name}</span>
                  <span
                    className="status-pill-inline"
                    style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                  >
                    {color.label}
                  </span>
                  <span className="status-list__time">{row.status === "open" ? `${row.queue} in line` : "—"}</span>
                </div>
              );
            })}
          </div>
        </article>
      </section>
    </>
  );
}