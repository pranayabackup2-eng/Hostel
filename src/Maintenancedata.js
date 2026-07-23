// Mock data source for the Maintenance Analytics page.

export const MAINTENANCE_DATA = {
  boys: {
    complaintResponseTime: { value: "22 min", deltaLabel: "-4 min vs. avg" },
    repairCompletionTime: { value: "3h 12m", deltaLabel: "+18 min vs. avg" },
    activeRepairDuration: { value: "1h 40m", deltaLabel: "avg per open task" },
    pendingTasks: { value: 6, deltaLabel: "2 high priority" },
    repeatVisits: { value: 3, deltaLabel: "this month" },
    responseTrend: [
      { day: "Mon", minutes: 28 },
      { day: "Tue", minutes: 24 },
      { day: "Wed", minutes: 30 },
      { day: "Thu", minutes: 19 },
      { day: "Fri", minutes: 22 },
      { day: "Sat", minutes: 26 },
      { day: "Sun", minutes: 21 },
    ],
    tasks: [
      { task: "Leaking tap", room: "Block A, Room 214", assignee: "Ramesh (Plumber)", status: "in-progress", logged: "10:22 AM" },
      { task: "Fan repair", room: "Block B, Room 108", assignee: "Suresh (Electrician)", status: "pending", logged: "11:05 AM" },
      { task: "Corridor light", room: "Block A, Floor 3", assignee: "Suresh (Electrician)", status: "done", logged: "9:15 AM" },
      { task: "Door lock", room: "Block C, Room 302", assignee: "Vikram (Carpenter)", status: "pending", logged: "1:40 PM" },
      { task: "Water heater", room: "Block B, Room 220", assignee: "Ramesh (Plumber)", status: "pending", logged: "2:10 PM" },
      { task: "Window latch", room: "Block A, Room 118", assignee: "Vikram (Carpenter)", status: "done", logged: "8:50 AM" },
    ],
  },
  girls: {
    complaintResponseTime: { value: "18 min", deltaLabel: "-2 min vs. avg" },
    repairCompletionTime: { value: "2h 45m", deltaLabel: "-10 min vs. avg" },
    activeRepairDuration: { value: "1h 15m", deltaLabel: "avg per open task" },
    pendingTasks: { value: 3, deltaLabel: "0 high priority" },
    repeatVisits: { value: 1, deltaLabel: "this month" },
    responseTrend: [
      { day: "Mon", minutes: 20 },
      { day: "Tue", minutes: 18 },
      { day: "Wed", minutes: 22 },
      { day: "Thu", minutes: 16 },
      { day: "Fri", minutes: 19 },
      { day: "Sat", minutes: 17 },
      { day: "Sun", minutes: 15 },
    ],
    tasks: [
      { task: "AC servicing", room: "Block A, Room 112", assignee: "Maintenance Supervisor", status: "in-progress", logged: "10:05 AM" },
      { task: "Window latch", room: "Block B, Room 204", assignee: "Authorized Carpenter", status: "done", logged: "9:20 AM" },
      { task: "Water cooler", room: "Ground floor", assignee: "Authorized Plumber", status: "pending", logged: "12:30 PM" },
    ],
  },
};