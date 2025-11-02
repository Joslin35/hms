export type UserRole = "admin" | "doctor" | "patient";

export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  avatarUrl: string;
};

export type Patient = {
  id: string;
  name: string;
  avatarUrl: string;
  dateOfBirth: string;
  gender: "Male" | "Female" | "Other";
  medicalHistory: string;
  currentCondition: string;
  recentTreatments: string;
  demographicInformation: string;
};

export type Appointment = {
  id: string;
  patient: Patient;
  doctor: Doctor;
  date: Date;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled";
  reason: string;
};

export type Billing = {
  id: string;
  patientId: string;
  date: Date;
  amount: number;
  status: "Paid" | "Unpaid";
  invoiceUrl: string;
};

export type Room = {
  id: string;
  roomNumber: string;
  type: "Standard" | "ICU" | "Private";
  isOccupied: boolean;
  patientId?: string;
};
