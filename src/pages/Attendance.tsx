import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Calendar, CheckCircle2, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Attendance = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const classAttendance = [
    { class: "10-A", total: 45, present: 43, absent: 2, late: 0, percentage: 95.6 },
    { class: "10-B", total: 42, present: 40, absent: 1, late: 1, percentage: 95.2 },
    { class: "9-A", total: 48, present: 46, absent: 2, late: 0, percentage: 95.8 },
    { class: "9-B", total: 44, present: 41, absent: 2, late: 1, percentage: 93.2 },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex flex-col">
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Attendance Management</h1>
                <p className="text-sm text-muted-foreground">Track daily attendance for students and staff</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Mark Attendance
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Today's Attendance</p>
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">94.2%</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Present</p>
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-success">2,683</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Absent</p>
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold text-destructive">164</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Late Arrivals</p>
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-accent">23</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="p-6 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">Today: December 15, 2024</h3>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Change Date
                </Button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <span className="text-sm font-medium text-foreground">Students Present</span>
                  <span className="text-sm font-bold text-success">2,683 / 2,847</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <span className="text-sm font-medium text-foreground">Staff Present</span>
                  <span className="text-sm font-bold text-success">179 / 184</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                  <span className="text-sm font-medium text-foreground">Overall Attendance</span>
                  <span className="text-sm font-bold text-primary">94.2%</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Trend</h3>
              <div className="h-48 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Attendance Graph: Last 7 Days</p>
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Class-wise Attendance (Today)</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Class</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Total Students</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Present</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Absent</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Late</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Percentage</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {classAttendance.map((cls, index) => (
                    <tr key={index} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{cls.class}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{cls.total}</td>
                      <td className="py-3 px-4 text-sm text-success">{cls.present}</td>
                      <td className="py-3 px-4 text-sm text-destructive">{cls.absent}</td>
                      <td className="py-3 px-4 text-sm text-accent">{cls.late}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                          {cls.percentage}%
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">View Details</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Attendance;
