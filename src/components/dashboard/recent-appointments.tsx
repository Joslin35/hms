import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { appointments } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function RecentAppointments() {
    const upcomingAppointments = appointments
    .filter(a => a.status === 'Scheduled')
    .sort((a,b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Appointments</CardTitle>
        <CardDescription>A list of scheduled appointments.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {upcomingAppointments.map((appointment) => (
          <div key={appointment.id} className="flex items-center gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={appointment.patient.avatarUrl} alt={appointment.patient.name} />
              <AvatarFallback>{appointment.patient.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-medium">{appointment.patient.name}</p>
              <p className="text-sm text-muted-foreground">with {appointment.doctor.name}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{appointment.time}</p>
              <p className="text-xs text-muted-foreground">{appointment.date.toLocaleDateString()}</p>
            </div>
          </div>
        ))}
         {upcomingAppointments.length === 0 && (
            <p className="text-center text-sm text-muted-foreground">No upcoming appointments.</p>
        )}
      </CardContent>
    </Card>
  );
}
