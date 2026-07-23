// Mock data source for the Reports & Analytics page.

export const REPORTS_DATA = {
  boys: {
    weeklyTrend: [
      { week: "Jun 22", violations: 7, compliance: 88 },
      { week: "Jun 29", violations: 6, compliance: 89 },
      { week: "Jul 6", violations: 5, compliance: 91 },
      { week: "Jul 13", violations: 4, compliance: 93 },
    ],
    reportHistory: [
      { name: "Weekly operations summary", range: "Jul 7 – Jul 13, 2026", generated: "Jul 14, 2026", format: "PDF" },
      { name: "Security trends report", range: "Jun 2026", generated: "Jul 5, 2026", format: "CSV" },
      { name: "Housekeeping performance report", range: "Jun 2026", generated: "Jul 3, 2026", format: "PDF" },
      { name: "Safety compliance report", range: "Q2 2026", generated: "Jul 1, 2026", format: "PDF" },
    ],
  },
  girls: {
    weeklyTrend: [
      { week: "Jun 22", violations: 3, compliance: 93 },
      { week: "Jun 29", violations: 2, compliance: 94 },
      { week: "Jul 6", violations: 1, compliance: 96 },
      { week: "Jul 13", violations: 1, compliance: 96 },
    ],
    reportHistory: [
      { name: "Weekly operations summary", range: "Jul 7 – Jul 13, 2026", generated: "Jul 14, 2026", format: "PDF" },
      { name: "Security trends report", range: "Jun 2026", generated: "Jul 5, 2026", format: "CSV" },
      { name: "Mess operations report", range: "Jun 2026", generated: "Jul 2, 2026", format: "CSV" },
      { name: "Safety compliance report", range: "Q2 2026", generated: "Jul 1, 2026", format: "PDF" },
    ],
  },
};