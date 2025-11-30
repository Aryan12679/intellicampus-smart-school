import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GraduationCap, CheckSquare, Calendar, DollarSign, FileText, TrendingUp } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const ParentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { profile } = useAuth();

  const stats = [
    { title: "Attendance Rate", value: "95%", icon: CheckSquare, color: "text-success" },
    { title: "Average Marks", value: "85%", icon: TrendingUp, color: "text-primary" },
    { title: "Pending Fees", value: "₹5,000", icon: DollarSign, color: "text-destructive" },
    { title: "Homework Pending", value: "3", icon: FileText, color: "text-accent" },
  ];

  const quickActions = [
    { label: "View Report Card", icon: FileText, path: "/reports" },
    { label: "Pay Fees", icon: DollarSign, path: "/payments" },
    { label: "Check Attendance", icon: CheckSquare, path: "/attendance" },
    { label: "View Timetable", icon: Calendar, path: "/timetable" },
    { label: "Homework", icon: FileText, path: "/homework" },
    { label: "Exam Results", icon: TrendingUp, path: "/exams" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto p-6 space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Parent Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Welcome, {profile?.full_name || "Parent"}
                </p>
                {profile?.parent_of && (
                  <p className="text-sm text-muted-foreground">Child: Student ID {profile.parent_of}</p>
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                Academic Year: 2024-25
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card 
                  key={stat.title}
                  className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Monitor your child's progress</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {quickActions.map((action, index) => (
                    <Button
                      key={action.label}
                      variant="outline"
                      className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-primary/10 transition-all duration-300"
                      onClick={() => window.location.href = action.path}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <action.icon className="w-6 h-6" />
                      <span className="text-sm">{action.label}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Updates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Announcements</CardTitle>
                  <CardDescription>Latest updates from school</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center py-8">
                      School announcements will appear here
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Events</CardTitle>
                  <CardDescription>Important dates and events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center py-8">
                      Upcoming events will appear here
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ParentDashboard;
