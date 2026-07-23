// Mock data source for the Workforce Movement Analytics page.

export const MOVEMENT_DATA = {
  boys: {
    zoneTransitionCount: { value: 1842, deltaLabel: "+3.8% vs. yesterday" },
    restrictedAreaEntry: { value: 1, deltaLabel: "1 resolved" },
    congestionDetection: { value: 2, deltaLabel: "zones flagged today" },
    zoneCompliance: [
      { zone: "Block A", compliance: 96 },
      { zone: "Block B", compliance: 91 },
      { zone: "Mess hall", compliance: 88 },
      { zone: "Reception / gate", compliance: 98 },
      { zone: "Maintenance workshop", compliance: 84 },
    ],
    areaCoverage: { value: "94%", deltaLabel: "of zones actively monitored" },
    movementEvents: [
      { type: "Restricted area entry", detail: "Non-authorized staff detected near server room", level: "high", time: "11:20 AM" },
      { type: "Congestion", detail: "Mess hall at 92% capacity, sustained 12+ min", level: "medium", time: "1:05 PM" },
      { type: "Off-zone staff", detail: "Housekeeping staff detected outside Block A assignment", level: "low", time: "9:40 AM" },
    ],
  },
  girls: {
    zoneTransitionCount: { value: 1420, deltaLabel: "+1.9% vs. yesterday" },
    restrictedAreaEntry: { value: 0, deltaLabel: "none today" },
    congestionDetection: { value: 1, deltaLabel: "zone flagged today" },
    zoneCompliance: [
      { zone: "Block A", compliance: 97 },
      { zone: "Block B", compliance: 95 },
      { zone: "Mess hall", compliance: 93 },
      { zone: "Reception / gate", compliance: 99 },
      { zone: "Maintenance workshop", compliance: 90 },
    ],
    areaCoverage: { value: "97%", deltaLabel: "of zones actively monitored" },
    movementEvents: [
      { type: "Congestion", detail: "Mess hall at 88% capacity, sustained 8+ min", level: "low", time: "12:50 PM" },
      { type: "Off-zone staff", detail: "Maintenance staff detected outside assigned block", level: "low", time: "10:15 AM" },
    ],
  },
};