import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, BookOpen, Calendar, GraduationCap, Award } from "lucide-react";

const Academics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
                <h1 className="text-2xl font-bold text-foreground">Academic Management</h1>
                <p className="text-sm text-muted-foreground">Manage curriculum, syllabus, and academic activities</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Subjects</p>
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">42</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Academic Sessions</p>
                <Calendar className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">3</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Programs</p>
                <GraduationCap className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">8</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Achievements</p>
                <Award className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">156</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Current Academic Year</h3>
              <div className="space-y-3">
                <div className="flex justify-between p-3 rounded-lg bg-secondary/30">
                  <span className="text-sm text-foreground">Session</span>
                  <span className="text-sm font-medium text-foreground">2024-2025</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-secondary/30">
                  <span className="text-sm text-foreground">Current Term</span>
                  <span className="text-sm font-medium text-foreground">Term 2</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-secondary/30">
                  <span className="text-sm text-foreground">Days Completed</span>
                  <span className="text-sm font-medium text-foreground">142 / 210</span>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-secondary/30">
                  <p className="text-sm font-medium text-foreground">Mid-Term Exams</p>
                  <p className="text-xs text-muted-foreground">December 20 - 28, 2024</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/30">
                  <p className="text-sm font-medium text-foreground">Parent-Teacher Meeting</p>
                  <p className="text-xs text-muted-foreground">January 5, 2025</p>
                </div>
                <div className="p-3 rounded-lg bg-secondary/30">
                  <p className="text-sm font-medium text-foreground">Science Fair</p>
                  <p className="text-xs text-muted-foreground">January 15, 2025</p>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Academics;
