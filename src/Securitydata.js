// Mock data source for the Security & Access Analytics page.
// Swap for real API data later — structure mirrors hostelData.js.

export const SECURITY_DATA = {
  boys: {
    entryVerificationTime: { value: "18s", deltaLabel: "-2s vs. yesterday" },
    visitorWaitingTime: { value: "3m 40s", deltaLabel: "+0.4m vs. avg" },
    studentEntryExit: { value: 412, deltaLabel: "218 in · 194 out" },
    unauthorizedEntry: { value: 2, deltaLabel: "both resolved" },
    lateNightEntry: { value: 7, deltaLabel: "after 10 PM" },
    securityStaffAvailability: { value: 9, of: 11, deltaLabel: "2 on break" },
    verificationTrend: [
      { time: "6am", avgSeconds: 14 },
      { time: "8am", avgSeconds: 22 },
      { time: "10am", avgSeconds: 16 },
      { time: "12pm", avgSeconds: 19 },
      { time: "2pm", avgSeconds: 15 },
      { time: "4pm", avgSeconds: 18 },
      { time: "6pm", avgSeconds: 26 },
      { time: "8pm", avgSeconds: 20 },
      { time: "10pm", avgSeconds: 24 },
    ],
    incidents: [
      { type: "Unauthorized entry", detail: "Tailgating attempt, Main Gate", level: "high", time: "9:42 PM" },
      { type: "Late night entry", detail: "Student returned after curfew, Gate 2", level: "medium", time: "10:58 PM" },
      { type: "Unauthorized entry", detail: "Non-resident attempted entry, Gate 1", level: "high", time: "6:15 PM" },
      { type: "Visitor overstay", detail: "Visitor exceeded 60 min limit", level: "low", time: "4:20 PM" },
    ],
  },
  girls: {
    entryVerificationTime: { value: "21s", deltaLabel: "+1s vs. yesterday" },
    visitorWaitingTime: { value: "2m 55s", deltaLabel: "-0.3m vs. avg" },
    studentEntryExit: { value: 356, deltaLabel: "180 in · 176 out" },
    unauthorizedEntry: { value: 0, deltaLabel: "none today" },
    lateNightEntry: { value: 2, deltaLabel: "after 10 PM" },
    securityStaffAvailability: { value: 8, of: 9, deltaLabel: "1 on break" },
    verificationTrend: [
      { time: "6am", avgSeconds: 16 },
      { time: "8am", avgSeconds: 24 },
      { time: "10am", avgSeconds: 18 },
      { time: "12pm", avgSeconds: 20 },
      { time: "2pm", avgSeconds: 17 },
      { time: "4pm", avgSeconds: 19 },
      { time: "6pm", avgSeconds: 23 },
      { time: "8pm", avgSeconds: 21 },
      { time: "10pm", avgSeconds: 22 },
    ],
    incidents: [
      { type: "Late night entry", detail: "Student returned after curfew, Reception", level: "medium", time: "10:12 PM" },
      { type: "Visitor overstay", detail: "Visitor exceeded 60 min limit", level: "low", time: "5:05 PM" },
    ],
  },
};