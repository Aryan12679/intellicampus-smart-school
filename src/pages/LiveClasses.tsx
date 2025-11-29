import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Video, Plus, Clock, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const LiveClasses = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const classes = [
    { id: 1, subject: "Mathematics", class: "10-A", teacher: "Mr. Vikram Singh", time: "10:00 AM", duration: "45 min", students: 45, status: "Live" },
    { id: 2, subject: "Science", class: "10-B", teacher: "Ms. Priya Patel", time: "11:00 AM", duration: "45 min", students: 42, status: "Scheduled" },
    { id: 3, subject: "English", class: "9-A", teacher: "Mrs. Anita Desai", time: "02:00 PM", duration: "45 min", students: 48, status: "Scheduled" },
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
                <h1 className="text-2xl font-bold text-foreground">Live Classes</h1>
                <p className="text-sm text-muted-foreground">Conduct and manage virtual classrooms</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Class
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Live Now</p>
                <Video className="h-5 w-5 text-destructive animate-pulse" />
              </div>
              <p className="text-3xl font-bold text-foreground">3</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Today's Classes</p>
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">24</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Students Online</p>
                <Users className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,247</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Attendance Rate</p>
                <Users className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">89.4%</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Today's Schedule</h3>
            <div className="space-y-4">
              {classes.map((cls) => (
                <div key={cls.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Video className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-1">{cls.subject}</h4>
                        <div className="flex flex-wrap gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">{cls.class}</Badge>
                          <Badge 
                            variant="outline" 
                            className={cls.status === "Live" ? "bg-destructive/10 text-destructive animate-pulse" : "bg-accent/10 text-accent"}
                          >
                            {cls.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{cls.teacher}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {cls.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {cls.students} students
                          </span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant={cls.status === "Live" ? "default" : "outline"}
                      className={cls.status === "Live" ? "bg-gradient-hero" : ""}
                    >
                      {cls.status === "Live" ? "Join Now" : "View Details"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default LiveClasses;
