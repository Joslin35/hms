import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { appointments, billings, patients } from "@/lib/data";
import { Download, Calendar, DollarSign, User } from "lucide-react";

export default function PatientDashboardPage() {
    const patient = patients[0];
    const myAppointments = appointments.filter(a => a.patient.id === patient.id && a.status === 'Scheduled');
    const myBillings = billings.filter(b => b.patientId === patient.id);

    return (
        <div className="grid gap-8">
            <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="h-20 w-20 border-2 border-primary">
                        <AvatarImage src={patient.avatarUrl} alt={patient.name} />
                        <AvatarFallback className="text-3xl">{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-2xl font-headline">{patient.name}</CardTitle>
                        <CardDescription>
                            {patient.gender}, born {patient.dateOfBirth}
                        </CardDescription>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5 text-primary" /> Upcoming Appointments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Doctor</TableHead>
                                    <TableHead>Reason</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {myAppointments.length > 0 ? myAppointments.map(appt => (
                                    <TableRow key={appt.id}>
                                        <TableCell>{appt.date.toLocaleDateString()} at {appt.time}</TableCell>
                                        <TableCell>{appt.doctor.name}</TableCell>
                                        <TableCell>{appt.reason}</TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center">No upcoming appointments.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5 text-primary" /> Billing History</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Invoice</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {myBillings.map(bill => (
                                    <TableRow key={bill.id}>
                                        <TableCell>{bill.date.toLocaleDateString()}</TableCell>
                                        <TableCell>${bill.amount.toFixed(2)}</TableCell>
                                        <TableCell>
                                            <Badge variant={bill.status === "Paid" ? "secondary" : "destructive"}>{bill.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="icon" asChild>
                                                <a href={bill.invoiceUrl}><Download className="h-4 w-4" /></a>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
