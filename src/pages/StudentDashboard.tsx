import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, FileText, Video, CheckSquare, TrendingUp } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { profile } = useAuth();

  const stats = [
    { title: "Attendance", value: "92%", icon: CheckSquare, color: "text-success" },
    { title: "Assignments Due", value: "4", icon: FileText, color: "text-accent" },
    { title: "Average Score", value: "88%", icon: TrendingUp, color: "text-primary" },
    { title: "Classes Today", value: "6", icon: Calendar, color: "text-primary" },
  ];

  const quickActions = [
    { label: "My Timetable", icon: Calendar, path: "/timetable" },
    { label: "Homework", icon: FileText, path: "/homework" },
    { label: "Join Live Class", icon: Video, path: "/live-classes" },
    { label: "E-Library", icon: BookOpen, path: "/library" },
    { label: "Exam Results", icon: TrendingUp, path: "/exams" },
    { label: "Digital Content", icon: BookOpen, path: "/content" },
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
                <h1 className="text-3xl font-bold text-foreground">Student Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                  Welcome, {profile?.full_name || "Student"}
                </p>
                {profile?.class && profile?.section && (
                  <p className="text-sm text-muted-foreground">
                    Class: {profile.class} - Section: {profile.section}
                  </p>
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
                <CardDescription>Access your learning resources</CardDescription>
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

            {/* Today's Schedule and Homework */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              <Card>
                <CardHeader>
                  <CardTitle>Pending Homework</CardTitle>
                  <CardDescription>Assignments due soon</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center py-8">
                      Homework assignments will appear here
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

export default StudentDashboard;
