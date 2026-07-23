import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Timer,
  Hourglass,
  DoorOpen,
  ShieldX,
  MoonStar,
  Users,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { SECURITY_DATA } from "./Securitydata";

const LEVEL_COLOR = {
  high: "#DC2626",
  medium: "#F7983A",
  low: "#64748B",
};

export default function Security() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = SECURITY_DATA[hostel];

  const statCards = [
    {
      label: "Entry verification time",
      icon: Timer,
      value: data.entryVerificationTime.value,
      unit: "average today",
      delta: data.entryVerificationTime.deltaLabel,
    },
    {
      label: "Visitor waiting time",
      icon: Hourglass,
      value: data.visitorWaitingTime.value,
      unit: "average today",
      delta: data.visitorWaitingTime.deltaLabel,
    },
    {
      label: "Student entry/exit",
      icon: DoorOpen,
      value: data.studentEntryExit.value,
      unit: "movements today",
      delta: data.studentEntryExit.deltaLabel,
    },
    {
      label: "Unauthorized entry",
      icon: ShieldX,
      value: data.unauthorizedEntry.value,
      unit: "detected today",
      delta: data.unauthorizedEntry.deltaLabel,
    },
    {
      label: "Late night entry",
      icon: MoonStar,
      value: data.lateNightEntry.value,
      unit: "flagged today",
      delta: data.lateNightEntry.deltaLabel,
    },
    {
      label: "Security staff availability",
      icon: Users,
      value: `${data.securityStaffAvailability.value}/${data.securityStaffAvailability.of}`,
      unit: "on duty now",
      delta: data.securityStaffAvailability.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Security & access analytics</h1>
        <p>How efficiently security staff manage hostel access and visitor movement — {hostelLabel.toLowerCase()}.</p>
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
              <h2>Entry verification time, through the day</h2>
              <p>Average seconds per verification, hourly</p>
            </div>
          </div>
          <div className="panel__chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.verificationTrend}>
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
                />
                <Line type="monotone" dataKey="avgSeconds" stroke="#F7983A" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Recent security incidents</h2>
              <p>Most recent flagged events</p>
            </div>
          </div>
          <div className="alert-feed">
            {data.incidents.length === 0 ? (
              <p className="stat-card__helper">No flagged incidents today.</p>
            ) : (
              data.incidents.map((inc, i) => (
                <div className="alert-feed__row" key={i}>
                  <span
                    className="alert-feed__dot"
                    style={{ background: LEVEL_COLOR[inc.level] }}
                  />
                  <div className="alert-feed__text">
                    <div className="alert-feed__title">{inc.type}</div>
                    <div className="alert-feed__detail">{inc.detail}</div>
                  </div>
                  <span className="alert-feed__time">{inc.time}</span>
                </div>
              ))
            )}
          </div>
        </article>
      </section>
    </>
  );
}