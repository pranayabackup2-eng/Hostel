import {
  ArrowLeftRight,
  ShieldX,
  Users2,
  Grid3x3,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { MOVEMENT_DATA } from "./Movementdata";

const LEVEL_COLOR = {
  high: "#DC2626",
  medium: "#F7983A",
  low: "#64748B",
};

export default function Movement() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const data = MOVEMENT_DATA[hostel];

  const statCards = [
    {
      label: "Zone transition count",
      icon: ArrowLeftRight,
      value: data.zoneTransitionCount.value.toLocaleString(),
      unit: "transitions today",
      delta: data.zoneTransitionCount.deltaLabel,
    },
    {
      label: "Restricted area entry",
      icon: ShieldX,
      value: data.restrictedAreaEntry.value,
      unit: "detected today",
      delta: data.restrictedAreaEntry.deltaLabel,
    },
    {
      label: "Congestion detection",
      icon: Users2,
      value: data.congestionDetection.value,
      unit: "flagged today",
      delta: data.congestionDetection.deltaLabel,
    },
    {
      label: "Area coverage",
      icon: Grid3x3,
      value: data.areaCoverage.value,
      unit: "of property monitored",
      delta: data.areaCoverage.deltaLabel,
    },
  ];

  return (
    <>
      <div className="content__heading">
        <h1>Workforce movement analytics</h1>
        <p>Staff movement and operational efficiency across zones — {hostelLabel.toLowerCase()}.</p>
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
              <h2>Assigned zone compliance</h2>
              <p>Share of shift time staff spent in their assigned zone, by area</p>
            </div>
          </div>
          <div className="coverage-list">
            {data.zoneCompliance.map((row) => (
              <div className="coverage-list__row" key={row.zone}>
                <div className="coverage-list__top">
                  <span className="coverage-list__label">{row.zone}</span>
                  <span style={{ fontSize: 12.5, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                    {row.compliance}%
                  </span>
                </div>
                <div className="coverage-bar">
                  <div className="coverage-bar__fill" style={{ width: `${row.compliance}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel__head">
            <div>
              <h2>Movement alerts</h2>
              <p>Restricted access, congestion, off-zone events</p>
            </div>
          </div>
          <div className="alert-feed">
            {data.movementEvents.length === 0 ? (
              <p className="stat-card__helper">No flagged events today.</p>
            ) : (
              data.movementEvents.map((event, i) => (
                <div className="alert-feed__row" key={i}>
                  <span className="alert-feed__dot" style={{ background: LEVEL_COLOR[event.level] }} />
                  <div className="alert-feed__text">
                    <div className="alert-feed__title">{event.type}</div>
                    <div className="alert-feed__detail">{event.detail}</div>
                  </div>
                  <span className="alert-feed__time">{event.time}</span>
                </div>
              ))
            )}
          </div>
        </article>
      </section>
    </>
  );
}