import { useState, useMemo } from "react";
import { AlertTriangle, ShieldAlert, ArrowLeftRight, ShieldCheck } from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { SECURITY_DATA } from "./Securitydata";
import { MOVEMENT_DATA } from "./Movementdata";
import { SAFETY_DATA } from "./Safetydata";

const LEVEL_COLOR = {
  high: { bg: "#FEF2F2", fg: "#DC2626", ring: "#FECACA", label: "High" },
  medium: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Medium" },
  low: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Low" },
};

const LEVEL_FILTERS = ["all", "high", "medium", "low"];

const SECTION_ICON = {
  Security: ShieldAlert,
  Movement: ArrowLeftRight,
  Safety: ShieldCheck,
};

export default function Alerts() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const [filter, setFilter] = useState("all");

  const allAlerts = useMemo(() => {
    const security = (SECURITY_DATA[hostel].incidents || []).map((a) => ({ ...a, section: "Security" }));
    const movement = (MOVEMENT_DATA[hostel].movementEvents || []).map((a) => ({ ...a, section: "Movement" }));
    const safety = (SAFETY_DATA[hostel].incidents || []).map((a) => ({ ...a, section: "Safety" }));
    return [...security, ...movement, ...safety];
  }, [hostel]);

  const visible = filter === "all" ? allAlerts : allAlerts.filter((a) => a.level === filter);

  const countFor = (lvl) => (lvl === "all" ? allAlerts.length : allAlerts.filter((a) => a.level === lvl).length);

  return (
    <>
      <div className="content__heading">
        <h1>Alerts</h1>
        <p>All flagged events across security, movement, and safety — {hostelLabel.toLowerCase()}.</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {LEVEL_FILTERS.map((lvl) => {
          const isActive = filter === lvl;
          return (
            <button
              key={lvl}
              onClick={() => setFilter(lvl)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 14px",
                fontSize: 13,
                fontWeight: 600,
                fontFamily: "Inter, sans-serif",
                textTransform: "capitalize",
                borderRadius: 8,
                border: `1px solid ${isActive ? "#F7983A" : "#E2E8F0"}`,
                background: isActive ? "#F7983A" : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "#64748B",
                cursor: "pointer",
              }}
            >
              {lvl}
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "1px 6px",
                  borderRadius: 999,
                  background: isActive ? "rgba(255,255,255,0.25)" : "#F1F5F9",
                  color: isActive ? "#FFFFFF" : "#94A3B8",
                }}
              >
                {countFor(lvl)}
              </span>
            </button>
          );
        })}
      </div>

      <section className="panel" style={{ padding: 0, overflow: "hidden" }}>
        {visible.length === 0 ? (
          <p style={{ padding: 24, textAlign: "center", fontSize: 13, color: "var(--text-dim)" }}>
            No alerts match this filter.
          </p>
        ) : (
          <div>
            {visible.map((a, i) => {
              const color = LEVEL_COLOR[a.level];
              const SectionIcon = SECTION_ICON[a.section] || AlertTriangle;
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    padding: "16px 20px",
                    borderBottom: i === visible.length - 1 ? "none" : "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: color.bg,
                      color: color.fg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <SectionIcon size={16} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 13.5, fontWeight: 700, color: "var(--text)" }}>{a.type}</span>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 700,
                          padding: "2px 8px",
                          borderRadius: 999,
                          background: color.bg,
                          color: color.fg,
                          border: `1px solid ${color.ring}`,
                        }}
                      >
                        {color.label}
                      </span>
                      <span style={{ fontSize: 11, color: "var(--text-faint)", fontFamily: "var(--font-mono)" }}>
                        {a.section}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--text-dim)" }}>{a.detail}</div>
                  </div>

                  <span style={{ fontSize: 12, color: "var(--text-faint)", fontFamily: "var(--font-mono)", whiteSpace: "nowrap" }}>
                    {a.time}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}