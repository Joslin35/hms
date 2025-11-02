import { Doctor, Patient, Appointment, Billing } from "@/lib/types";
import { subDays, addDays, addHours } from "date-fns";

export const doctors: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Emily Carter",
    specialty: "Cardiologist",
    avatarUrl: "https://picsum.photos/seed/doc1/100/100",
  },
  {
    id: "doc-2",
    name: "Dr. Ben Adams",
    specialty: "Neurologist",
    avatarUrl: "https://picsum.photos/seed/doc2/100/100",
  },
];

export const patients: Patient[] = [
  {
    id: "pat-1",
    name: "John Smith",
    avatarUrl: "https://picsum.photos/seed/p1/100/100",
    dateOfBirth: "1985-05-20",
    gender: "Male",
    medicalHistory: "Hypertension, Type 2 Diabetes.",
    currentCondition: "Experiencing chest pain and shortness of breath.",
    recentTreatments: "Prescribed beta-blockers and advised lifestyle changes.",
    demographicInformation: "45-year-old male, lives in a dense urban area.",
  },
  {
    id: "pat-2",
    name: "Sarah Johnson",
    avatarUrl: "https://picsum.photos/seed/p2/100/100",
    dateOfBirth: "1992-11-30",
    gender: "Female",
    medicalHistory: "Asthma, seasonal allergies.",
    currentCondition: "Severe headache and dizziness.",
    recentTreatments: "Pain relievers and advised rest.",
    demographicInformation: "31-year-old female, suburban resident.",
  },
  {
    id: "pat-3",
    name: "Michael Brown",
    avatarUrl: "https://picsum.photos/seed/p3/100/100",
    dateOfBirth: "1978-02-15",
    gender: "Male",
    medicalHistory: "History of migraines.",
    currentCondition: "Follow-up for migraine treatment.",
    recentTreatments: "Adjusted medication dosage.",
    demographicInformation: "46-year-old male, works a high-stress job.",
  },
  {
    id: "pat-4",
    name: "Jessica Williams",
    avatarUrl: "https://picsum.photos/seed/p4/100/100",
    dateOfBirth: "2001-07-10",
    gender: "Female",
    medicalHistory: "None",
    currentCondition: "Annual check-up.",
    recentTreatments: "Standard vaccinations and blood tests.",
    demographicInformation: "22-year-old female, college student.",
  },
  {
    id: "pat-5",
    name: "David Jones",
    avatarUrl: "https://picsum.photos/seed/p5/100/100",
    dateOfBirth: "1965-09-05",
    gender: "Male",
    medicalHistory: "Coronary artery disease, previous heart attack in 2020.",
    currentCondition: "Post-surgery follow-up for bypass.",
    recentTreatments: "Cardiac rehabilitation program.",
    demographicInformation: "58-year-old male, retired.",
  },
];

const now = new Date();

export const appointments: Appointment[] = [
  {
    id: "apt-1",
    patient: patients[0],
    doctor: doctors[0],
    date: now,
    time: addHours(now, 2).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: "Scheduled",
    reason: "Chest Pain",
  },
  {
    id: "apt-2",
    patient: patients[1],
    doctor: doctors[1],
    date: now,
    time: addHours(now, 3).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: "Scheduled",
    reason: "Severe Headache",
  },
  {
    id: "apt-3",
    patient: patients[2],
    doctor: doctors[1],
    date: addDays(now, 1),
    time: "11:00 AM",
    status: "Scheduled",
    reason: "Migraine Follow-up",
  },
  {
    id: "apt-4",
    patient: patients[3],
    doctor: doctors[0],
    date: subDays(now, 1),
    time: "02:00 PM",
    status: "Completed",
    reason: "Annual Check-up",
  },
   {
    id: "apt-5",
    patient: patients[4],
    doctor: doctors[0],
    date: addDays(now, 2),
    time: "09:30 AM",
    status: "Scheduled",
    reason: "Post-surgery Follow-up",
  },
];

export const billings: Billing[] = [
  {
    id: "bill-1",
    patientId: "pat-1",
    date: subDays(now, 5),
    amount: 350.00,
    status: "Paid",
    invoiceUrl: "#",
  },
   {
    id: "bill-2",
    patientId: "pat-1",
    date: subDays(now, 20),
    amount: 150.00,
    status: "Paid",
    invoiceUrl: "#",
  },
  {
    id: "bill-3",
    patientId: "pat-4",
    date: subDays(now, 1),
    amount: 75.00,
    status: "Unpaid",
    invoiceUrl: "#",
  }
]
