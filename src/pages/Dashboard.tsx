import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  DollarSign,
  Bus,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Menu
} from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const stats = [
    {
      title: "Total Students",
      value: "2,847",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "text-primary"
    },
    {
      title: "Total Staff",
      value: "184",
      change: "+3%",
      trend: "up",
      icon: GraduationCap,
      color: "text-accent"
    },
    {
      title: "Active Classes",
      value: "86",
      change: "0%",
      trend: "neutral",
      icon: BookOpen,
      color: "text-success"
    },
    {
      title: "Fee Collection",
      value: "₹45.2L",
      change: "+18%",
      trend: "up",
      icon: DollarSign,
      color: "text-accent"
    }
  ];

  const recentActivities = [
    {
      title: "New admission approved",
      description: "Rahul Kumar - Class 8A",
      time: "2 minutes ago",
      icon: CheckCircle2,
      color: "text-success"
    },
    {
      title: "Fee payment received",
      description: "₹25,000 from Priya Sharma",
      time: "15 minutes ago",
      icon: DollarSign,
      color: "text-accent"
    },
    {
      title: "Staff leave request",
      description: "Mr. Patel - Medical leave",
      time: "1 hour ago",
      icon: AlertCircle,
      color: "text-accent"
    },
    {
      title: "Bus route updated",
      description: "Route B - New stops added",
      time: "2 hours ago",
      icon: Bus,
      color: "text-primary"
    }
  ];

  const upcomingEvents = [
    {
      date: "15",
      month: "Dec",
      title: "Annual Sports Day",
      time: "9:00 AM"
    },
    {
      date: "20",
      month: "Dec",
      title: "Parent-Teacher Meeting",
      time: "10:00 AM"
    },
    {
      date: "25",
      month: "Dec",
      title: "Winter Break Begins",
      time: "All Day"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back, Admin</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Academic Year: 2024-25
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <Card key={index} className="p-6 bg-gradient-card border-border hover:shadow-lg transition-all duration-300">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground mb-2">{stat.value}</p>
                    <div className="flex items-center gap-1">
                      <TrendingUp className={`h-4 w-4 ${stat.trend === 'up' ? 'text-success' : 'text-muted-foreground'}`} />
                      <span className={`text-sm ${stat.trend === 'up' ? 'text-success' : 'text-muted-foreground'}`}>
                        {stat.change} from last month
                      </span>
                    </div>
                  </div>
                  <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <Card className="lg:col-span-2 p-6 bg-gradient-card border-border">
              <h2 className="text-xl font-semibold text-foreground mb-6">Recent Activities</h2>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className={`h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                      <activity.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                      <Clock className="h-3 w-3" />
                      <span>{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Upcoming Events */}
            <Card className="p-6 bg-gradient-card border-border">
              <h2 className="text-xl font-semibold text-foreground mb-6">Upcoming Events</h2>
              <div className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{event.date}</div>
                      <div className="text-xs text-muted-foreground uppercase">{event.month}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Events
              </Button>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mt-6 p-6 bg-gradient-card border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[
                { label: "New Admission", icon: Users },
                { label: "Mark Attendance", icon: CheckCircle2 },
                { label: "Create Assignment", icon: BookOpen },
                { label: "Schedule Class", icon: Calendar },
                { label: "Add Expense", icon: DollarSign },
                { label: "Track Bus", icon: Bus }
              ].map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <action.icon className="h-6 w-6" />
                  <span className="text-xs">{action.label}</span>
                </Button>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
