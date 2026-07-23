import { useState, useRef, useEffect, useMemo } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  ShieldCheck,
  SprayCan,
  Wrench,
  UtensilsCrossed,
  Clock,
  TrendingUp,
  ShieldAlert,
  Users,
  ClipboardList,
  Bell,
  Menu,
  ChevronLeft,
  CircleDot,
} from "lucide-react";
import { useHostel } from "./HostelContext";
import { HOSTEL_DATA } from "./hostelData";
import { SECURITY_DATA } from "./Securitydata";
import { MOVEMENT_DATA } from "./Movementdata";
import { SAFETY_DATA } from "./Safetydata";
import "./Dashboard.css";

const NAV_ITEMS = [
  { label: "Main dashboard", icon: LayoutGrid, path: "/" },
  { label: "Security & access", icon: ShieldCheck, path: "/security" },
  { label: "Housekeeping", icon: SprayCan, path: "/housekeeping" },
  { label: "Maintenance", icon: Wrench, path: "/maintenance" },
  { label: "Mess & dining", icon: UtensilsCrossed, path: "/dining" },
  { label: "Workforce productivity", icon: Clock, path: "/productivity" },
  { label: "Workforce movement", icon: TrendingUp, path: "/movement" },
  { label: "Safety & compliance", icon: ShieldAlert, path: "/safety" },
  { label: "Alerts", icon: Bell, path: "/alerts" },
  { label: "Staff roles", icon: Users, path: "/staff" },
  { label: "Reports", icon: ClipboardList, path: "/reports" },
];

// Only show the most recent few in the dropdown preview; "View all" links to /alerts for the full list.
const DROPDOWN_LIMIT = 3;

const LEVEL_DOT = { high: "#DC2626", medium: "#F7983A", low: "#64748B" };

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);
  const navigate = useNavigate();
  const { hostel, setHostel } = useHostel();

  const allAlerts = useMemo(() => {
    const security = (SECURITY_DATA[hostel].incidents || []).map((a) => ({ ...a, section: "Security" }));
    const movement = (MOVEMENT_DATA[hostel].movementEvents || []).map((a) => ({ ...a, section: "Movement" }));
    const safety = (SAFETY_DATA[hostel].incidents || []).map((a) => ({ ...a, section: "Safety" }));
    return [...security, ...movement, ...safety];
  }, [hostel]);

  const previewAlerts = allAlerts.slice(0, DROPDOWN_LIMIT);

  useEffect(() => {
    function handleClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function goToAlerts() {
    navigate("/alerts");
    setNotifOpen(false);
  }

  return (
    <div className={`shell ${collapsed ? "shell--collapsed" : ""}`}>
      <aside className={`sidebar ${mobileNavOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__brand">
          <div className="brand__mark">H</div>
          {!collapsed && (
            <div className="brand__text">
              <span className="brand__name">HostelPulse</span>
              <span className="brand__sub">Workforce Analytics</span>
            </div>
          )}
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMobileNavOpen(false)}
              className={({ isActive }) => `nav__item ${isActive ? "nav__item--active" : ""}`}
              title={item.label}
            >
              <item.icon size={18} strokeWidth={2} />
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <button
          className="sidebar__collapse"
          onClick={() => setCollapsed((c) => !c)}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft size={16} className={collapsed ? "flip" : ""} />
          {!collapsed && <span>Collapse</span>}
        </button>
      </aside>

      {mobileNavOpen && <div className="scrim" onClick={() => setMobileNavOpen(false)} />}

      <div className="main">
        <header className="topbar">
          <button className="topbar__menu" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>

          <div className="hostel-toggle">
            {Object.entries(HOSTEL_DATA).map(([key, data]) => (
              <button
                key={key}
                className={`hostel-toggle__btn ${hostel === key ? "hostel-toggle__btn--active" : ""}`}
                onClick={() => setHostel(key)}
              >
                {data.label}
              </button>
            ))}
          </div>

          <div className="topbar__right">
            <div className="live-clock">
              <CircleDot size={12} className="live-clock__pulse" />
              <span>Live monitoring</span>
            </div>

            <div className="notif-wrap" ref={notifRef}>
              <button
                className="icon-btn"
                aria-label="Notifications"
                onClick={() => setNotifOpen((o) => !o)}
              >
                <Bell size={17} />
                {allAlerts.length > 0 && <span className="icon-btn__dot" />}
              </button>

              {notifOpen && (
                <div className="notif-dropdown">
                  <div className="notif-dropdown__head">
                    <span>Notifications</span>
                    <span className="notif-dropdown__count">{allAlerts.length} new</span>
                  </div>
                  {previewAlerts.length === 0 ? (
                    <p style={{ padding: "16px", fontSize: 13, color: "var(--text-dim)", textAlign: "center" }}>
                      No alerts right now.
                    </p>
                  ) : (
                    previewAlerts.map((n, i) => (
                      <div className="notif-dropdown__row" key={i}>
                        <span
                          className="notif-dropdown__dot"
                          style={{ background: LEVEL_DOT[n.level] }}
                        />
                        <div className="notif-dropdown__text">
                          <div className="notif-dropdown__title">{n.type}</div>
                          <div className="notif-dropdown__detail">{n.detail}</div>
                        </div>
                        <span className="notif-dropdown__time">{n.time}</span>
                      </div>
                    ))
                  )}
                  <button className="notif-dropdown__viewall" onClick={goToAlerts}>
                    View all
                  </button>
                </div>
              )}
            </div>

            <div className="profile">
              <div className="profile__avatar">W</div>
              <div className="profile__info">
                <span className="profile__name">Warden Admin</span>
                <span className="profile__role">Chief Warden</span>
              </div>
            </div>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}