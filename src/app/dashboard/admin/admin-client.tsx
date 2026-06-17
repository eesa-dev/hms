"use client";

import {
  Users,
  Activity,
  Clock,
  ArrowUpRight,
  TrendingUp,
  MoreVertical,
  Calendar,
  ShieldCheck,
  Plus,
  ArrowRight,
  Download,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

interface ActivityLogItem {
  id: string;
  type: string;
  detail: string;
  time: string | Date;
  status: string;
}

interface AdminData {
  totalPatients?: number;
  totalDoctors?: number;
  newRegistrations24h?: number;
  activityLog?: ActivityLogItem[];
}

interface AdminClientProps {
  initialData: AdminData;
}

const SIMULATED_ACTIVITIES: Omit<ActivityLogItem, "id" | "time">[] = [
  {
    detail: "Dr. Elizabeth Vance updated prescription for Patient Aaron Stark",
    type: "Pharmacy",
    status: "Success",
  },
  {
    detail: "New registration request received from Patient Clara Oswald",
    type: "Registration",
    status: "Success",
  },
  {
    detail: "Appointment scheduled: Dr. Gregory House with Patient John Watson",
    type: "Appointment",
    status: "Success",
  },
  {
    detail: "Database backup completed successfully (Node US-East-1)",
    type: "Registration",
    status: "Completed",
  },
  {
    detail: "Pharmacy Inventory: Amoxicillin stock replenished",
    type: "Pharmacy",
    status: "Success",
  },
  {
    detail: "Urgent: Nurse call alert in Ward 3C resolved",
    type: "Appointment",
    status: "Completed",
  },
  {
    detail: "Billing statement processed for Patient Arthur Dent",
    type: "Pharmacy",
    status: "Success",
  },
  {
    detail: "API Latency spike resolved for Electronic Health Records service",
    type: "Registration",
    status: "Success",
  },
  {
    detail: "New admission: Patient Eleanor Shellstrop to Room 402",
    type: "Registration",
    status: "Success",
  },
];

export default function AdminClient({ initialData }: AdminClientProps) {
  const [mounted, setMounted] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const [activities, setActivities] = useState<ActivityLogItem[]>(
    initialData.activityLog || []
  );
  const [operationLoad, setOperationLoad] = useState(84);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    if (isLive) {
      toast.success("Live Monitor activated. Real-time updates streaming.");
      intervalId = setInterval(() => {
        // Fluctuate operation load
        setOperationLoad(() => Math.floor(Math.random() * 16) + 75); // 75% to 90%

        // Add random activity
        const randomItem =
          SIMULATED_ACTIVITIES[
            Math.floor(Math.random() * SIMULATED_ACTIVITIES.length)
          ];
        const newActivity: ActivityLogItem = {
          id: `sim-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          detail: randomItem.detail,
          type: randomItem.type,
          status: randomItem.status,
          time: new Date(),
        };

        setActivities((prev) => [newActivity, ...prev].slice(0, 10));
      }, 4000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isLive]);

  const toggleLiveMonitor = () => {
    setIsLive((prev) => {
      if (prev) {
        toast.info("Live Monitor paused.");
      }
      return !prev;
    });
  };

  const handleExportPDF = async () => {
    const toastId = toast.loading("Generating operational report...");
    try {
      // Dynamically import jsPDF to avoid any SSR rendering/import-time issues in Next.js
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      const timestamp = new Date().toLocaleString();

      // Color Palette - Clinical Slate & Indigo
      const primaryColor = [79, 70, 229]; // RGB for Indigo 600 (#4f46e5)
      const slateDark = [15, 23, 42]; // RGB for Slate 900
      const slateMuted = [100, 116, 139]; // RGB for Slate 500
      const borderLight = [226, 232, 240]; // RGB for Slate 200

      // Document Header
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(0, 0, 210, 15, "F"); // Colored top strip

      // Title & Logo
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text("HMS", 15, 32);
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(".", 33, 32);

      doc.setFontSize(18);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text("Operational Summary Report", 15, 42);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(slateMuted[0], slateMuted[1], slateMuted[2]);
      doc.text(`Generated: ${timestamp}`, 15, 48);
      doc.text("Role: System Administrator", 15, 53);

      // Horizontal Divider
      doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
      doc.setLineWidth(0.5);
      doc.line(15, 58, 195, 58);

      // SECTION 1: Key Metrics
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text("Key Performance Metrics", 15, 68);

      // Draw metric cards
      const metrics = [
        { label: "Total Patients", value: String(initialData.totalPatients || 0) },
        { label: "Total Doctors", value: String(initialData.totalDoctors || 0) },
        { label: "New Requests (24h)", value: `+${initialData.newRegistrations24h || 0}` },
        { label: "System Status", value: "Active (All nodes online)" },
      ];

      let cardY = 74;
      metrics.forEach((metric) => {
        // Draw a light background card for each metric
        doc.setFillColor(248, 250, 252); // Light background (slate 50)
        doc.rect(15, cardY, 180, 12, "F");
        doc.setDrawColor(241, 245, 249); // slate 100
        doc.rect(15, cardY, 180, 12, "S");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
        doc.text(metric.label, 20, cardY + 8);

        doc.setFont("helvetica", "normal");
        doc.text(metric.value, 120, cardY + 8);

        cardY += 15;
      });

      // SECTION 2: System Activity Logs
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
      doc.text("Recent System Activity", 15, cardY + 8);

      const tableStartY = cardY + 14;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setFillColor(241, 245, 249);
      doc.rect(15, tableStartY, 180, 8, "F");

      // Table Headers
      doc.text("Activity Details", 18, tableStartY + 6);
      doc.text("Type", 110, tableStartY + 6);
      doc.text("Status", 155, tableStartY + 6);

      doc.setFont("helvetica", "normal");
      let rowY = tableStartY + 8;
      
      activities.slice(0, 10).forEach((log) => {
        // Draw bottom border for row
        doc.setDrawColor(241, 245, 249);
        doc.line(15, rowY + 10, 195, rowY + 10);

        // Details text (truncate if too long to fit in cell)
        const detailText = log.detail.length > 50 ? log.detail.substring(0, 47) + "..." : log.detail;
        doc.text(detailText, 18, rowY + 7);
        doc.text(log.type, 110, rowY + 7);
        doc.text(log.status, 155, rowY + 7);

        rowY += 11;
      });

      // Footer
      doc.setFontSize(8);
      doc.setTextColor(slateMuted[0], slateMuted[1], slateMuted[2]);
      doc.text("HMS Hospital Management System — Confidential", 15, 285);
      doc.text("Page 1 of 1", 180, 285);

      doc.save(`HMS-Executive-Summary-${new Date().toISOString().split('T')[0]}.pdf`);
      toast.success("Operational summary report downloaded successfully!", { id: toastId });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF report. Please try again.", { id: toastId });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-(--breakpoint-2xl) mx-auto">
      {/* Page Header — Ref: admin-dashboard.png */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            System Overview
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor hospital operations, registrations, and system health.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="bg-card shadow-sm border-border hover:bg-muted font-semibold"
            onClick={handleExportPDF}
          >
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
          <Button
            className={`font-semibold transition-all flex items-center ${
              isLive
                ? "bg-emerald-50 hover:bg-emerald-100/80 text-emerald-700 border border-emerald-200/60 shadow-sm"
                : "bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
            }`}
            onClick={toggleLiveMonitor}
          >
            {isLive ? (
              <>
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Monitoring Live
              </>
            ) : (
              <>
                <Activity className="mr-2 h-4 w-4" /> Live Monitor
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Metrics Row — Ref: admin-dashboard.png style */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Patients — Highlighted Card */}
        <Card className="shadow-lg border-primary/20 bg-primary text-primary-foreground relative overflow-hidden group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider opacity-80">
              Total Patients
            </CardTitle>
            <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
              <Link href="/dashboard/admin/staff">
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold">
              {initialData.totalPatients || 0}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold bg-white/20 w-fit px-2 py-1 rounded-md">
              <TrendingUp size={12} />
              <span>Increased from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border bg-card hover:border-primary/50 transition-colors relative">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Total Doctors
            </CardTitle>
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
              <Link href="/dashboard/admin/staff">
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold text-foreground">
              {initialData.totalDoctors || 0}
            </div>
            <p className="mt-4 text-xs font-medium text-success flex items-center gap-1">
              <TrendingUp size={12} /> 2+ Active Today
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border bg-card hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              New Requests
            </CardTitle>
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
              <Link href="/dashboard/admin/staff">
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold text-foreground">
              +{initialData.newRegistrations24h || 0}
            </div>
            <p className="mt-4 text-xs font-medium text-muted-foreground">
              Registrations in 24h
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border bg-card hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-extrabold text-primary">Active</div>
            <p className="mt-4 text-xs font-medium text-success flex items-center gap-1">
              <ShieldCheck size={12} /> All nodes online
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Areas — Ref: admin-dashboard.png layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Log — Ref: Team Collaboration / Last Orders style */}
        <Card className="lg:col-span-2 shadow-sm border-border bg-card rounded-2xl overflow-hidden flex flex-col">
          <CardHeader className="px-6 py-5 border-b border-border bg-muted/30">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold">
                  System Activity
                </CardTitle>
                <CardDescription>
                  Track real-time actions across the platform.
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary font-semibold hover:bg-primary/10"
              >
                View All <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            {activities.length === 0 ? (
              <div className="h-64 flex flex-col justify-center items-center text-muted-foreground">
                <Clock className="h-10 w-10 opacity-15 mb-3" />
                <p>No recent system activity recorded.</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {activities.map((activity) => {
                  const typeStyles: Record<string, string> = {
                    Registration: "bg-info/10 text-info border-info/20",
                    Appointment: "bg-success/10 text-success border-success/20",
                    Pharmacy: "bg-warning/10 text-warning border-warning/20",
                  };

                  return (
                    <div
                      key={activity.id}
                      className="group px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground shrink-0 border border-border group-hover:border-primary/50 transition-colors">
                          <Activity
                            size={18}
                            className="group-hover:text-primary transition-colors"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-foreground">
                            {activity.detail}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <span
                              className={`text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded border ${typeStyles[activity.type] || "bg-muted text-muted-foreground border-border"}`}
                            >
                              {activity.type}
                            </span>
                            <span className="text-[10px] text-muted-foreground font-medium flex items-center gap-1">
                              <Clock size={10} />
                              {mounted
                                ? formatDistanceToNow(new Date(activity.time), {
                                    addSuffix: true,
                                  })
                                : "Loading..."}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-tight uppercase border ${
                            activity.status === "Success" ||
                            activity.status === "Completed"
                              ? "bg-success/10 text-success border-success/30"
                              : activity.status === "Alert"
                                ? "bg-destructive/10 text-destructive border-destructive/30"
                                : "bg-warning/10 text-warning border-warning/30"
                          }`}
                        >
                          {activity.status}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground"
                        >
                          <MoreVertical size={16} />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Side Panel Visuals — Ref: admin-dashboard.png reminders/tracker */}
        <div className="space-y-8">
          {/* Quick Stats Placeholder Visual */}
          <Card className="shadow-sm border-border bg-card rounded-2xl overflow-hidden">
            <CardHeader className="px-6 py-5 border-b border-border bg-muted/30">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                Operation Load
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-center py-4">
                <div className="relative h-32 w-32">
                  {/* Simplified Gauge Placeholder */}
                  <div className="absolute inset-0 rounded-full border-8 border-muted" />
                  <div className="absolute inset-0 rounded-full border-8 border-primary border-r-transparent border-b-transparent rotate-45" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-foreground">
                      {operationLoad}%
                    </span>
                    <span className="text-[9px] font-bold uppercase text-muted-foreground tracking-tighter">
                      {operationLoad > 85 ? "High Load" : "Normal"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Database Sync</span>
                  <span className="font-bold text-success">Optimized</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-500 ease-out" 
                    style={{ width: `${operationLoad}%` }} 
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* System Reminders */}
          <Card className="shadow-sm border-border bg-card rounded-2xl overflow-hidden">
            <div className="p-6 bg-success text-success-foreground relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:rotate-12 transition-transform">
                <Calendar size={120} strokeWidth={1} />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">
                Upcoming Event
              </h3>
              <p className="text-xl font-black mb-1">Weekly Staff Sync</p>
              <p className="text-sm opacity-90 mb-6 flex items-center gap-2 font-medium">
                <Clock size={14} /> 02:00 pm - 03:00 pm
              </p>
              <Button className="w-full bg-white text-success hover:bg-white/90 font-bold">
                Join Meeting
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
