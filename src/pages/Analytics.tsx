import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, TrendingUp, Users, BookOpen, DollarSign, Download } from "lucide-react";

const Analytics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const metrics = [
    { title: "Student Enrollment", value: "2,847", change: "+12%", icon: Users },
    { title: "Attendance Rate", value: "94.2%", change: "+2.1%", icon: TrendingUp },
    { title: "Academic Performance", value: "87.5%", change: "+5.3%", icon: BookOpen },
    { title: "Fee Collection", value: "₹45.2L", change: "+18%", icon: DollarSign },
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
                <h1 className="text-2xl font-bold text-foreground">Analytics & Reports</h1>
                <p className="text-sm text-muted-foreground">Comprehensive insights and data visualization</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {metrics.map((metric, index) => (
              <Card key={index} className="p-6 bg-gradient-card border-border">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{metric.title}</p>
                    <p className="text-3xl font-bold text-foreground mb-2">{metric.value}</p>
                    <p className="text-sm text-success">{metric.change} vs last month</p>
                  </div>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <metric.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Trends</h3>
              <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Chart: Enrollment, Attendance, Performance Trends</p>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Fee Collection Status</h3>
              <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Chart: Collection vs Outstanding</p>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Analytics;
