import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./Dashboard";
import Security from "./Security";
import Housekeeping from "./Housekeeping";
import Maintenance from "./Maintenance";
import Dining from "./Dining";
import Productivity from "./Productivity";
import Movement from "./Movement";
import Safety from "./Safety";
import Staff from "./Staff";
import EmployeeDetail from "./EmployeeDetail";
import Alerts from "./Alerts";
import Reports from "./Reports";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="security" element={<Security />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="housekeeping" element={<Housekeeping />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="dining" element={<Dining />} />
        <Route path="productivity" element={<Productivity />} />
        <Route path="movement" element={<Movement />} />
        <Route path="safety" element={<Safety />} />
        <Route path="staff" element={<Staff />} />
        <Route path="staff/:id" element={<EmployeeDetail />} />
        <Route path="reports" element={<Reports />} />
      </Route>
    </Routes>
  );
}