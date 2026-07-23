import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { STAFF_DATA } from "./Staffdata";

const STATUS_COLOR = {
  active: { bg: "#ECFDF5", fg: "#059669", ring: "#A7F3D0", label: "Active" },
  break: { bg: "#FFF7ED", fg: "#F7983A", ring: "#FED7AA", label: "Break" },
  offline: { bg: "#F1F5F9", fg: "#64748B", ring: "#E2E8F0", label: "Offline" },
};

export default function Staff() {
  const { hostel } = useHostel();
  const hostelLabel = HOSTEL_DATA[hostel].label;
  const roster = STAFF_DATA[hostel];
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("all");

  const departments = useMemo(
    () => ["all", ...Array.from(new Set(roster.map((m) => m.dept)))],
    [roster]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return roster.filter((m) => {
      const matchesDept = dept === "all" || m.dept === dept;
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.employeeId.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [roster, query, dept]);

  return (
    <>
      <div className="content__heading">
        <h1>Staff roles</h1>
        <p>All roles tracked across the activity-intelligence system — {hostelLabel.toLowerCase()}. Click any row for detail.</p>
      </div>

      <section className="panel">
        <div className="panel__head">
          <div>
            <h2>Staff roster</h2>
            <p>
              {filtered.length} of {roster.length} staff members shown
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "8px 12px",
              flex: "1 1 220px",
              minWidth: 200,
            }}
          >
            <Search size={15} style={{ color: "var(--text-faint)", flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Search name, role, or employee ID…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                fontSize: 13.5,
                width: "100%",
                fontFamily: "var(--font-ui)",
                color: "var(--text)",
                background: "transparent",
              }}
            />
          </div>

          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            style={{
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "8px 12px",
              fontSize: 13.5,
              fontFamily: "var(--font-ui)",
              color: "var(--text)",
              background: "var(--panel)",
            }}
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d === "all" ? "All departments" : d}
              </option>
            ))}
          </select>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Department</th>
                <th>Status</th>
                <th style={{ textAlign: "right" }}>Employee ID</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="data-table__dim" style={{ textAlign: "center", padding: "24px 16px" }}>
                    No staff match "{query}"{dept !== "all" ? ` in ${dept}` : ""}.
                  </td>
                </tr>
              ) : (
                filtered.map((member) => {
                  const color = STATUS_COLOR[member.status];
                  return (
                    <tr
                      key={member.id}
                      style={{ cursor: "pointer" }}
                      onClick={() => navigate(`/staff/${member.id}`)}
                    >
                      <td style={{ fontWeight: 600 }}>{member.name}</td>
                      <td className="data-table__dim">{member.role}</td>
                      <td className="data-table__dim">{member.dept}</td>
                      <td>
                        <span
                          className="status-pill-inline"
                          style={{ background: color.bg, color: color.fg, border: `1px solid ${color.ring}` }}
                        >
                          {color.label}
                        </span>
                      </td>
                      <td className="data-table__dim" style={{ textAlign: "right" }}>{member.employeeId}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}