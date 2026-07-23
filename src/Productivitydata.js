// Mock data source for the Workforce Productivity Analytics page.

export const PRODUCTIVITY_DATA = {
  boys: {
    activeTime: { value: "76%", deltaLabel: "+1.1% vs. avg" },
    idleTime: { value: "15%", deltaLabel: "-0.6% vs. avg" },
    breakDuration: { value: "21 min", deltaLabel: "avg per staff" },
    phoneUsageDuration: { value: "6 min", deltaLabel: "avg per staff" },
    zoneOccupancyTime: { value: "4h 40m", deltaLabel: "avg in assigned zone" },
    taskCompletionCount: { value: 58, deltaLabel: "+4 vs. yesterday" },
    activeIdleByDept: [
      { dept: "Security", active: 340, idle: 60 },
      { dept: "Housekeeping", active: 312, idle: 68 },
      { dept: "Maintenance", active: 268, idle: 92 },
      { dept: "Mess staff", active: 355, idle: 45 },
    ],
    taskCompletion: [
      { name: "R. Kumar", role: "Housekeeping", tasksCompleted: 14, target: 16 },
      { name: "Ben Santos", role: "Security guard", tasksCompleted: 9, target: 10 },
      { name: "Ramesh", role: "Plumber", tasksCompleted: 5, target: 6 },
      { name: "Suresh", role: "Electrician", tasksCompleted: 4, target: 6 },
    ],
  },
  girls: {
    activeTime: { value: "81%", deltaLabel: "+0.8% vs. avg" },
    idleTime: { value: "11%", deltaLabel: "-0.4% vs. avg" },
    breakDuration: { value: "18 min", deltaLabel: "avg per staff" },
    phoneUsageDuration: { value: "4 min", deltaLabel: "avg per staff" },
    zoneOccupancyTime: { value: "5h 05m", deltaLabel: "avg in assigned zone" },
    taskCompletionCount: { value: 47, deltaLabel: "+2 vs. yesterday" },
    activeIdleByDept: [
      { dept: "Security", active: 320, idle: 40 },
      { dept: "Housekeeping", active: 330, idle: 50 },
      { dept: "Maintenance", active: 210, idle: 55 },
      { dept: "Mess staff", active: 300, idle: 35 },
    ],
    taskCompletion: [
      { name: "P. Sharma", role: "Housekeeping", tasksCompleted: 15, target: 16 },
      { name: "K. Devi", role: "Housekeeping", tasksCompleted: 14, target: 14 },
      { name: "Maintenance Supervisor", role: "Maintenance", tasksCompleted: 6, target: 7 },
    ],
  },
};