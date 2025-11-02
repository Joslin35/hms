"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Patient } from "@/lib/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ReadmissionPrediction } from "@/components/dashboard/readmission-prediction";
import { Wand2 } from "lucide-react";

type PatientTableProps = {
  patients: Patient[];
};

export function PatientTable({ patients }: PatientTableProps) {
  const [selectedPatient, setSelectedPatient] = React.useState<Patient | null>(null);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);

  const handlePredictClick = (patient: Patient) => {
    setSelectedPatient(patient);
    setIsDialogOpen(true);
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead className="hidden sm:table-cell">Gender</TableHead>
              <TableHead className="hidden md:table-cell">Date of Birth</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.map((patient) => (
              <TableRow key={patient.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={patient.avatarUrl} alt={patient.name} />
                      <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{patient.name}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <Badge variant="outline">{patient.gender}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{patient.dateOfBirth}</TableCell>
                <TableCell className="text-right">
                  <Button variant="outline" size="sm" onClick={() => handlePredictClick(patient)}>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Predict Readmission
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Readmission Prediction</DialogTitle>
            <DialogDescription>
              Analyze patient data to predict the likelihood of readmission.
            </DialogDescription>
          </DialogHeader>
          {selectedPatient && <ReadmissionPrediction patient={selectedPatient} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
