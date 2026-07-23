// Mock data source for the Mess & Dining Analytics page.

export const DINING_DATA = {
  boys: {
    studentWaitingTime: { value: "6m 20s", deltaLabel: "-40s vs. avg" },
    queueLength: { value: 14, deltaLabel: "peak this hour" },
    counterAvailability: { value: 4, of: 5, deltaLabel: "1 closed for refill" },
    servingTime: { value: "38s", deltaLabel: "per student, avg" },
    diningHallOccupancy: { value: 72, deltaLabel: "of seating capacity" },
    mealTrend: [
      { meal: "Breakfast", waitingMin: 4, queueLength: 8 },
      { meal: "Lunch", waitingMin: 7, queueLength: 16 },
      { meal: "Snacks", waitingMin: 3, queueLength: 6 },
      { meal: "Dinner", waitingMin: 6, queueLength: 14 },
    ],
    counters: [
      { name: "Counter 1 — Main course", status: "open", queue: 5 },
      { name: "Counter 2 — Rice & bread", status: "open", queue: 4 },
      { name: "Counter 3 — Beverages", status: "open", queue: 2 },
      { name: "Counter 4 — Salad & sides", status: "closed", queue: 0 },
      { name: "Counter 5 — Dessert", status: "open", queue: 3 },
    ],
  },
  girls: {
    studentWaitingTime: { value: "5m 05s", deltaLabel: "-25s vs. avg" },
    queueLength: { value: 10, deltaLabel: "peak this hour" },
    counterAvailability: { value: 4, of: 4, deltaLabel: "all open" },
    servingTime: { value: "32s", deltaLabel: "per student, avg" },
    diningHallOccupancy: { value: 65, deltaLabel: "of seating capacity" },
    mealTrend: [
      { meal: "Breakfast", waitingMin: 3, queueLength: 6 },
      { meal: "Lunch", waitingMin: 5, queueLength: 12 },
      { meal: "Snacks", waitingMin: 2, queueLength: 4 },
      { meal: "Dinner", waitingMin: 5, queueLength: 10 },
    ],
    counters: [
      { name: "Counter 1 — Main course", status: "open", queue: 3 },
      { name: "Counter 2 — Rice & bread", status: "open", queue: 3 },
      { name: "Counter 3 — Beverages", status: "open", queue: 1 },
      { name: "Counter 4 — Dessert", status: "open", queue: 2 },
    ],
  },
};