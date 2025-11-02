import { OverviewCards } from "@/components/dashboard/overview-cards";
import { PatientVolumeChart } from "@/components/dashboard/patient-volume-chart";
import { RecentAppointments } from "@/components/dashboard/recent-appointments";

export default function AdminDashboardPage() {
  return (
    <div className="grid gap-8">
      <OverviewCards />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PatientVolumeChart />
        </div>
        <div>
          <RecentAppointments />
        </div>
      </div>
    </div>
  );
}
