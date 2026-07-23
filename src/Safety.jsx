import {
  Shirt,
  ShieldCheck,
  ShieldX,
  Siren,
  AlertTriangle,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { SAFETY_DATA } from "./Safetydata";

const STATUS_COLOR = {
  done: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Checked" },
  "in-progress": { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "In progress" },
  pending: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Pending" },
};

const LEVEL_COLOR = {
  high: "#DC2626",
  medium: "#F7983A",
  low: "#64748B",
};

export default function Safety() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = SAFETY_DATA[hostel];

  const statCards = [
    {
      label: "Uniform compliance",
      icon: Shirt,
      value: data.uniformCompliance.value,
      unit: "of shift time",
      delta: data.uniformCompliance.deltaLabel,
    },
    {
      label: "PPE compliance (housekeeping)",
      icon: ShieldCheck,
      value: data.ppeComplianceHousekeeping.value,
      unit: "of shift time",
      delta: data.ppeComplianceHousekeeping.deltaLabel,
    },
    {
      label: "Restricted area entry",
      icon: ShieldX,
      value: data.restrictedAreaEntry.value,
      unit: "detected today",
      delta: data.restrictedAreaEntry.deltaLabel,
    },
    {
      label: "Emergency response time",
      icon: Siren,
      value: data.emergencyResponseTime.value,
      unit: "average today",
      delta: data.emergencyResponseTime.deltaLabel,
    },
    {
      label: "Safety violation count",
      icon: AlertTriangle,
      value: data.safetyViolationCount.value,
      unit: "today",
      delta: data.safetyViolationCount.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Safety & compliance analytics</h1>
        <p>Operational safety and hostel policy compliance — {hostelLabel.toLowerCase()}.</p>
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
              <h2>Safety checkpoint status</h2>
              <p>Fire safety and emergency exit checks, current shift</p>
            </div>
          </div>
          <div className="status-list">
            {data.checkpoints.map((row) => {
              const color = STATUS_COLOR[row.status];
              return (
                <div className="status-list__row" key={row.point}>
                  <span className="status-list__label">{row.point}</span>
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

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Safety incidents</h2>
              <p>PPE, uniform, and restricted-area events today</p>
            </div>
          </div>
          <div className="alert-feed">
            {data.incidents.length === 0 ? (
              <p className="stat-card__helper">No flagged incidents today.</p>
            ) : (
              data.incidents.map((inc, i) => (
                <div className="alert-feed__row" key={i}>
                  <span className="alert-feed__dot" style={{ background: LEVEL_COLOR[inc.level] }} />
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