// Mock data source for the Staff Roles roster + Employee Detail page.
// Role lists per hostel type reflect the Boys Hostel / Girls Hostel staff
// breakdown from the workforce analytics spec.

export const STAFF_DATA = {
  boys: [
    {
      id: "b-warden-rao", name: "K. Ramesh Rao", role: "Chief Warden", dept: "Administration",
      status: "active", employeeId: "BH-1001", scheduledShift: "9:00 AM – 6:00 PM", actualClockIn: "8:52 AM",
      activePct: 71, complianceScore: 97, tasksAssigned: 6, tasksCompleted: 6,
    },
    {
      id: "b-warden-iyer", name: "S. Iyer", role: "Hostel Warden", dept: "Administration",
      status: "active", employeeId: "BH-1014", scheduledShift: "8:00 AM – 8:00 PM", actualClockIn: "7:58 AM",
      activePct: 78, complianceScore: 95, tasksAssigned: 10, tasksCompleted: 8,
    },
    {
      id: "b-sec-sup-nair", name: "Vikram Nair", role: "Security Supervisor", dept: "Security",
      status: "active", employeeId: "BH-2003", scheduledShift: "6:00 AM – 2:00 PM", actualClockIn: "5:57 AM",
      activePct: 88, complianceScore: 96, tasksAssigned: 14, tasksCompleted: 13,
    },
    {
      id: "b-sec-guard-ali", name: "Mohammed Ali", role: "Security Guard", dept: "Security",
      status: "active", employeeId: "BH-2041", scheduledShift: "10:00 PM – 6:00 AM", actualClockIn: "9:56 PM",
      activePct: 82, complianceScore: 91, tasksAssigned: 8, tasksCompleted: 7,
    },
    {
      id: "b-gate-op-singh", name: "Harpreet Singh", role: "Gate Operator", dept: "Security",
      status: "break", employeeId: "BH-2077", scheduledShift: "6:00 AM – 2:00 PM", actualClockIn: "6:04 AM",
      activePct: 65, complianceScore: 89, tasksAssigned: 5, tasksCompleted: 4,
    },
    {
      id: "b-hk-sup-yadav", name: "R. Yadav", role: "Housekeeping Supervisor", dept: "Housekeeping",
      status: "active", employeeId: "BH-3002", scheduledShift: "7:00 AM – 3:00 PM", actualClockIn: "6:59 AM",
      activePct: 74, complianceScore: 90, tasksAssigned: 12, tasksCompleted: 10,
    },
    {
      id: "b-hk-staff-kumar", name: "R. Kumar", role: "Housekeeping Staff", dept: "Housekeeping",
      status: "active", employeeId: "BH-3018", scheduledShift: "7:00 AM – 3:00 PM", actualClockIn: "7:10 AM",
      activePct: 69, complianceScore: 84, tasksAssigned: 16, tasksCompleted: 14,
    },
    {
      id: "b-elec-suresh", name: "Suresh", role: "Electrician", dept: "Maintenance",
      status: "active", employeeId: "BH-4005", scheduledShift: "9:00 AM – 5:00 PM", actualClockIn: "9:03 AM",
      activePct: 61, complianceScore: 93, tasksAssigned: 6, tasksCompleted: 4,
    },
    {
      id: "b-plumber-ramesh", name: "Ramesh", role: "Plumber", dept: "Maintenance",
      status: "offline", employeeId: "BH-4012", scheduledShift: "9:00 AM – 5:00 PM", actualClockIn: "—",
      activePct: 0, complianceScore: 88, tasksAssigned: 6, tasksCompleted: 5,
    },
    {
      id: "b-mess-mgr-joshi", name: "P. Joshi", role: "Mess Manager", dept: "Mess & Dining",
      status: "active", employeeId: "BH-5001", scheduledShift: "5:30 AM – 2:00 PM", actualClockIn: "5:28 AM",
      activePct: 85, complianceScore: 94, tasksAssigned: 9, tasksCompleted: 9,
    },
    {
      id: "b-serving-lal", name: "B. Lal", role: "Serving Staff", dept: "Mess & Dining",
      status: "active", employeeId: "BH-5019", scheduledShift: "6:30 AM – 9:30 AM, 6:30 PM – 9:30 PM", actualClockIn: "6:32 AM",
      activePct: 72, complianceScore: 90, tasksAssigned: 4, tasksCompleted: 4,
    },
  ],
  girls: [
    {
      id: "g-warden-menon", name: "Latha Menon", role: "Chief Warden", dept: "Administration",
      status: "active", employeeId: "GH-1001", scheduledShift: "9:00 AM – 6:00 PM", actualClockIn: "8:50 AM",
      activePct: 74, complianceScore: 98, tasksAssigned: 6, tasksCompleted: 6,
    },
    {
      id: "g-warden-fernandes", name: "M. Fernandes", role: "Resident Warden", dept: "Administration",
      status: "active", employeeId: "GH-1015", scheduledShift: "Resident, on-call", actualClockIn: "On premises",
      activePct: 80, complianceScore: 97, tasksAssigned: 8, tasksCompleted: 7,
    },
    {
      id: "g-sec-sup-devi", name: "K. Devi", role: "Female Security Supervisor", dept: "Security",
      status: "active", employeeId: "GH-2004", scheduledShift: "6:00 AM – 2:00 PM", actualClockIn: "5:59 AM",
      activePct: 90, complianceScore: 97, tasksAssigned: 12, tasksCompleted: 12,
    },
    {
      id: "g-sec-guard-priya", name: "P. Priya", role: "Female Security Guard", dept: "Security",
      status: "active", employeeId: "GH-2038", scheduledShift: "10:00 PM – 6:00 AM", actualClockIn: "9:58 PM",
      activePct: 84, complianceScore: 95, tasksAssigned: 8, tasksCompleted: 8,
    },
    {
      id: "g-reception-anjali", name: "Anjali Rao", role: "Reception Staff", dept: "Security",
      status: "active", employeeId: "GH-2061", scheduledShift: "8:00 AM – 4:00 PM", actualClockIn: "7:57 AM",
      activePct: 76, complianceScore: 93, tasksAssigned: 10, tasksCompleted: 9,
    },
    {
      id: "g-hk-sup-sharma", name: "P. Sharma", role: "Housekeeping Supervisor", dept: "Housekeeping",
      status: "active", employeeId: "GH-3002", scheduledShift: "7:00 AM – 3:00 PM", actualClockIn: "6:58 AM",
      activePct: 79, complianceScore: 93, tasksAssigned: 12, tasksCompleted: 12,
    },
    {
      id: "g-hk-staff-devi2", name: "K. Devi (Housekeeping)", role: "Housekeeping Staff", dept: "Housekeeping",
      status: "break", employeeId: "GH-3021", scheduledShift: "7:00 AM – 3:00 PM", actualClockIn: "7:05 AM",
      activePct: 68, complianceScore: 91, tasksAssigned: 14, tasksCompleted: 14,
    },
    {
      id: "g-maint-sup-nanda", name: "R. Nanda", role: "Maintenance Supervisor", dept: "Maintenance",
      status: "active", employeeId: "GH-4001", scheduledShift: "9:00 AM – 5:00 PM", actualClockIn: "9:00 AM",
      activePct: 63, complianceScore: 92, tasksAssigned: 7, tasksCompleted: 6,
    },
    {
      id: "g-elec-verma", name: "S. Verma", role: "Electrician (Authorized Access)", dept: "Maintenance",
      status: "offline", employeeId: "GH-4014", scheduledShift: "9:00 AM – 5:00 PM", actualClockIn: "—",
      activePct: 0, complianceScore: 90, tasksAssigned: 5, tasksCompleted: 4,
    },
    {
      id: "g-mess-mgr-kaur", name: "H. Kaur", role: "Mess Manager", dept: "Mess & Dining",
      status: "active", employeeId: "GH-5001", scheduledShift: "5:30 AM – 2:00 PM", actualClockIn: "5:27 AM",
      activePct: 87, complianceScore: 96, tasksAssigned: 9, tasksCompleted: 9,
    },
    {
      id: "g-serving-meera", name: "Meera S.", role: "Serving Staff", dept: "Mess & Dining",
      status: "active", employeeId: "GH-5022", scheduledShift: "6:30 AM – 9:30 AM, 6:30 PM – 9:30 PM", actualClockIn: "6:31 AM",
      activePct: 75, complianceScore: 92, tasksAssigned: 4, tasksCompleted: 4,
    },
  ],
};

// Deterministic pseudo-random generator, seeded by employee id, so each
// employee's history is stable across renders instead of reshuffling.
function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return function () {
    h = (h * 9301 + 49297) % 233280;
    return h / 233280;
  };
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// 7 days of active% history around the employee's current level.
export function generateActivityTrend(employee) {
  const rand = seededRandom(employee.id + "-trend");
  return DAY_LABELS.map((label) => {
    const wobble = (rand() - 0.5) * 22;
    return {
      label,
      activePct: Math.max(15, Math.min(100, Math.round(employee.activePct + wobble))),
    };
  });
}

const TASK_TEMPLATES = {
  Security: ["Gate rounds", "Visitor log review", "CCTV spot-check", "Late-entry follow-up"],
  Housekeeping: ["Floor cleaning", "Washroom cleaning", "Common area cleaning", "Route coverage check"],
  Maintenance: ["Complaint response", "Repair task", "Preventive check", "Parts inventory"],
  "Mess & Dining": ["Counter setup", "Serving shift", "Inventory check", "Hygiene checklist"],
  Administration: ["Resident check-in review", "Staff roster review", "Incident sign-off", "Parent call follow-up"],
};

export function generateAssignedTasks(employee) {
  const rand = seededRandom(employee.id + "-tasks");
  const templates = TASK_TEMPLATES[employee.dept] || TASK_TEMPLATES.Administration;
  return templates.map((task) => {
    const target = 2 + Math.floor(rand() * 4);
    const completed = Math.max(0, Math.min(target, Math.round(target * (0.6 + rand() * 0.4))));
    return { task, completed, target };
  });
}

const MOVEMENT_ZONES = ["Main gate", "Block A", "Block B", "Mess hall", "Reception", "Maintenance workshop"];

export function generateMovementHistory(employee) {
  const rand = seededRandom(employee.id + "-movement");
  const count = 3 + Math.floor(rand() * 3);
  const history = [];
  for (let i = 0; i < count; i++) {
    const zone = MOVEMENT_ZONES[Math.floor(rand() * MOVEMENT_ZONES.length)];
    const hour = 6 + Math.floor(rand() * 14);
    const minute = Math.floor(rand() * 60);
    const displayHour = hour > 12 ? hour - 12 : hour;
    const meridiem = hour >= 12 ? "PM" : "AM";
    history.push({ zone, time: `${displayHour}:${String(minute).padStart(2, "0")} ${meridiem}` });
  }
  return history.sort((a, b) => a.time.localeCompare(b.time));
}

const ALERT_TEMPLATES = [
  { type: "Late clock-in", level: "low", detail: "Clocked in after scheduled shift start" },
  { type: "Uniform compliance flag", level: "medium", detail: "Uniform/ID badge not detected during zone entry" },
  { type: "Extended break", level: "low", detail: "Break duration exceeded policy by several minutes" },
  { type: "Off-zone detection", level: "medium", detail: "Detected outside assigned zone during shift" },
];

export function generateAlerts(employee) {
  const rand = seededRandom(employee.id + "-alerts");
  const count = Math.floor(rand() * 3);
  const alerts = [];
  for (let i = 0; i < count; i++) {
    const template = ALERT_TEMPLATES[Math.floor(rand() * ALERT_TEMPLATES.length)];
    const hoursAgo = Math.floor(rand() * 48) + 1;
    alerts.push({
      ...template,
      timeLabel: hoursAgo < 24 ? `${hoursAgo} hr ago` : `${Math.floor(hoursAgo / 24)} day ago`,
    });
  }
  return alerts;
}