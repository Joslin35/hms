import { PatientTable } from "./patient-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { patients } from "@/lib/data";

export default function PatientsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Manage Patients</CardTitle>
                <CardDescription>View, edit, and manage all patient records in the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <PatientTable patients={patients} />
            </CardContent>
        </Card>
    );
}
