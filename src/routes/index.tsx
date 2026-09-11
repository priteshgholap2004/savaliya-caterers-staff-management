import React, { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/layout/AppLayout";
import { Dashboard } from "@/pages/dashboard/Dashboard";
import { StaffPool } from "@/pages/staff/StaffPool";
import { WomenCooksPage } from "@/pages/staff/WomenCooksPage";
import { Events } from "@/pages/events/Events";
import { Attendance } from "@/pages/attendance/Attendance";
import { Availability } from "@/pages/availability/Availability";
import { Payments } from "@/pages/payments/Payments";
import { Reports } from "@/pages/reports/Reports";
import { Locations } from "@/pages/locations/Locations";
import { Settings } from "@/pages/settings/Settings";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const [view, setView] = useState("dashboard");

  return (
    <AppLayout view={view} setView={setView}>
      {view === "dashboard" && <Dashboard />}
      {view === "staff" && <StaffPool />}
      {view === "womencooks" && <WomenCooksPage />}
      {view === "availability" && <Availability />}
      {view === "events" && <Events />}
      {view === "locations" && <Locations />}
      {view === "attendance" && <Attendance />}
      {view === "payments" && <Payments />}
      {view === "reports" && <Reports />}
      {view === "settings" && <Settings />}
    </AppLayout>
  );
}
