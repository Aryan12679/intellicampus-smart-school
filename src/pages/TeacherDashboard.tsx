import { useEffect, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Calendar, FileText, CheckSquare, Video } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const TeacherDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { profile } = useAuth();

  const stats = [
    { title: "My Classes", value: "5", icon: BookOpen, color: "text-primary" },
    { title: "Total Students", value: "125", icon: Users, color: "text-success" },
    { title: "Pending Assignments", value: "8", icon: FileText, color: "text-accent" },
    { title: "Today's Classes", value: "3", icon: Calendar, color: "text-primary" },
  ];

  const quickActions = [
    { label: "Take Attendance", icon: CheckSquare, path: "/attendance" },
    { label: "Create Assignment", icon: FileText, path: "/homework" },
    { label: "View Timetable", icon: Calendar, path: "/timetable" },
    { label: "Start Live Class", icon: Video, path: "/live-classes" },
    { label: "Grade Exams", icon: CheckSquare, path: "/exams" },
    { label: "My Students", icon: Users, path: "/students" },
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
                <h1 className="text-3xl font-bold text-foreground">Teacher Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Welcome, {profile?.full_name || "Teacher"}
                </p>
                {profile?.department && (
                  <p className="text-sm text-muted-foreground">Department: {profile.department}</p>
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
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
                <CardDescription>Common teaching tasks</CardDescription>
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

            {/* Today's Schedule */}
            <Card>
              <CardHeader>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Your classes for today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground text-center py-8">
                    Schedule information will load from timetable
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;
