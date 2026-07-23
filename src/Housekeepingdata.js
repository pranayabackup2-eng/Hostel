// Mock data source for the Housekeeping Analytics page.

export const HOUSEKEEPING_DATA = {
  boys: {
    floorCleaningDuration: { value: "42 min", deltaLabel: "-3 min vs. avg" },
    washroomCleaningDuration: { value: "26 min", deltaLabel: "+1 min vs. avg" },
    commonAreaCleaningTime: { value: "34 min", deltaLabel: "steady" },
    activeWorkingTime: { value: "5h 10m", deltaLabel: "82% of shift" },
    idleTime: { value: "1h 8m", deltaLabel: "18% of shift" },
    routeCoverage: { value: 88, deltaLabel: "+4% vs. yesterday" },
    activeIdleByStaff: [
      { name: "R. Kumar", active: 312, idle: 68 },
      { name: "S. Yadav", active: 288, idle: 92 },
      { name: "M. Prasad", active: 340, idle: 40 },
      { name: "A. Verma", active: 265, idle: 115 },
    ],
    zoneCoverage: [
      { zone: "Block A — Floors 1-4", coverage: 100, status: "done" },
      { zone: "Block B — Floors 1-4", coverage: 70, status: "in-progress" },
      { zone: "Common washrooms", coverage: 100, status: "done" },
      { zone: "Mess hall", coverage: 0, status: "pending" },
      { zone: "Recreation room", coverage: 100, status: "done" },
    ],
  },
  girls: {
    floorCleaningDuration: { value: "38 min", deltaLabel: "-1 min vs. avg" },
    washroomCleaningDuration: { value: "24 min", deltaLabel: "-2 min vs. avg" },
    commonAreaCleaningTime: { value: "30 min", deltaLabel: "steady" },
    activeWorkingTime: { value: "5h 32m", deltaLabel: "88% of shift" },
    idleTime: { value: "0h 46m", deltaLabel: "12% of shift" },
    routeCoverage: { value: 95, deltaLabel: "+2% vs. yesterday" },
    activeIdleByStaff: [
      { name: "P. Sharma", active: 330, idle: 50 },
      { name: "K. Devi", active: 350, idle: 30 },
      { name: "N. Reddy", active: 305, idle: 75 },
    ],
    zoneCoverage: [
      { zone: "Block A — Floors 1-3", coverage: 100, status: "done" },
      { zone: "Block B — Floors 1-3", coverage: 100, status: "done" },
      { zone: "Common washrooms", coverage: 60, status: "in-progress" },
      { zone: "Mess hall", coverage: 100, status: "done" },
      { zone: "Reading room", coverage: 0, status: "pending" },
    ],
  },
};