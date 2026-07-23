// Mock data source for the Safety & Compliance Analytics page.

export const SAFETY_DATA = {
  boys: {
    uniformCompliance: { value: "93%", deltaLabel: "+0.5pt vs. yesterday" },
    ppeComplianceHousekeeping: { value: "89%", deltaLabel: "+1.2pt vs. yesterday" },
    restrictedAreaEntry: { value: 1, deltaLabel: "1 resolved" },
    emergencyResponseTime: { value: "2m 15s", deltaLabel: "-8s vs. avg" },
    safetyViolationCount: { value: 4, deltaLabel: "-1 vs. yesterday" },
    checkpoints: [
      { point: "Main gate — fire extinguisher", status: "done", updated: "8:00 AM" },
      { point: "Block A — emergency exit", status: "done", updated: "8:10 AM" },
      { point: "Block B — emergency exit", status: "in-progress", updated: "10:30 AM" },
      { point: "Kitchen — fire suppression", status: "done", updated: "7:45 AM" },
      { point: "Generator room — access log", status: "pending", updated: "—" },
    ],
    incidents: [
      { type: "PPE violation", detail: "Housekeeping staff without gloves, Block B corridor", level: "medium", time: "10:05 AM" },
      { type: "Uniform violation", detail: "Security guard without ID badge, Main gate", level: "low", time: "8:30 AM" },
      { type: "Restricted area entry", detail: "Unbadged entry near generator room", level: "high", time: "11:40 AM" },
    ],
  },
  girls: {
    uniformCompliance: { value: "96%", deltaLabel: "+0.3pt vs. yesterday" },
    ppeComplianceHousekeeping: { value: "94%", deltaLabel: "+0.8pt vs. yesterday" },
    restrictedAreaEntry: { value: 0, deltaLabel: "none today" },
    emergencyResponseTime: { value: "1m 58s", deltaLabel: "-4s vs. avg" },
    safetyViolationCount: { value: 1, deltaLabel: "-2 vs. yesterday" },
    checkpoints: [
      { point: "Main gate — fire extinguisher", status: "done", updated: "7:55 AM" },
      { point: "Block A — emergency exit", status: "done", updated: "8:05 AM" },
      { point: "Block B — emergency exit", status: "done", updated: "8:20 AM" },
      { point: "Kitchen — fire suppression", status: "done", updated: "7:40 AM" },
      { point: "Reception — visitor log", status: "in-progress", updated: "9:15 AM" },
    ],
    incidents: [
      { type: "Uniform violation", detail: "Housekeeping staff without apron, Mess hall", level: "low", time: "9:20 AM" },
    ],
  },
};