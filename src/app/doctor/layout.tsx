import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Hospital,
} from "lucide-react";

import { Header } from "@/components/dashboard/header";
import { doctors } from "@/lib/data";

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const doctorUser = {
    name: "Dr. Emily Carter",
    email: "emily.carter@hospital.com",
    avatarUrl: doctors[0].avatarUrl,
  };
  
  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="h-16 justify-center items-center group-data-[collapsible=icon]:h-14">
          <Link href="/doctor/dashboard" className="flex items-center gap-2 font-bold text-primary-foreground group-data-[collapsible=icon]:justify-center">
            <Hospital className="h-6 w-6" />
            <span className="group-data-[collapsible=icon]:hidden font-headline">HMS</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Dashboard">
                <Link href="/doctor/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="My Patients">
                <Link href="#"><Users /><span>My Patients</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="My Appointments">
                <Link href="#"><CalendarDays /><span>My Appointments</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header title="Doctor Portal" user={doctorUser} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
