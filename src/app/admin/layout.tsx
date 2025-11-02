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
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  BedDouble,
  FileText,
  Hospital,
} from "lucide-react";

import { Header } from "@/components/dashboard/header";
import { Logo } from "@/components/icons/logo";
import { doctors } from "@/lib/data";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adminUser = {
    name: "Admin User",
    email: "admin@hospital.com",
    avatarUrl: "https://picsum.photos/seed/admin/100/100",
  };
  
  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="h-16 justify-center items-center group-data-[collapsible=icon]:h-14">
          <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold text-primary-foreground group-data-[collapsible=icon]:justify-center">
            <Hospital className="h-6 w-6" />
            <span className="group-data-[collapsible=icon]:hidden font-headline">HMS</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Dashboard">
                <Link href="/admin/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Patients">
                <Link href="/admin/patients"><Users /><span>Patients</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Doctors">
                <Link href="#"><Stethoscope /><span>Doctors</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Appointments">
                <Link href="#"><CalendarDays /><span>Appointments</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Rooms">
                <Link href="#"><BedDouble /><span>Rooms</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Billing">
                <Link href="#"><FileText /><span>Billing</span></Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
           {/* Can add elements to footer here */}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header title="Admin Dashboard" user={adminUser} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 bg-background">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
