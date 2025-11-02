import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Stethoscope, BedDouble, CalendarCheck } from "lucide-react";
import { patients, doctors, appointments } from "@/lib/data";

const stats = [
  {
    title: "Total Patients",
    value: patients.length,
    icon: Users,
    color: "text-blue-500",
  },
  {
    title: "Doctors on Staff",
    value: doctors.length,
    icon: Stethoscope,
    color: "text-green-500",
  },
  {
    title: "Rooms Available",
    value: "25/50",
    icon: BedDouble,
    color: "text-yellow-500",
  },
  {
    title: "Today's Appointments",
    value: appointments.filter(a => new Date(a.date).toDateString() === new Date().toDateString()).length,
    icon: CalendarCheck,
    color: "text-purple-500",
  },
];

export function OverviewCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
