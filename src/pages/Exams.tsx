import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Plus, ClipboardCheck, Calendar, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Exams = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const exams = [
    { id: 1, name: "Mid-Term Examination", class: "10-A", date: "Dec 20 - 28, 2024", status: "Scheduled", subjects: 8 },
    { id: 2, name: "Unit Test - Mathematics", class: "10-B", date: "Dec 18, 2024", status: "Scheduled", subjects: 1 },
    { id: 3, name: "Half-Yearly Examination", class: "All Classes", date: "Jan 15 - 25, 2025", status: "Upcoming", subjects: 10 },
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
                <h1 className="text-2xl font-bold text-foreground">Exams & Results</h1>
                <p className="text-sm text-muted-foreground">Manage examinations and view results</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Exam
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Scheduled Exams</p>
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">12</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Ongoing</p>
                <ClipboardCheck className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">3</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Results Published</p>
                <Award className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">45</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Pass Percentage</p>
                <Award className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">92.3%</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Upcoming Examinations</h3>
            <div className="space-y-4">
              {exams.map((exam) => (
                <div key={exam.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-foreground mb-2">{exam.name}</h4>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{exam.class}</Badge>
                        <Badge variant="outline" className={exam.status === "Scheduled" ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"}>
                          {exam.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {exam.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <ClipboardCheck className="h-3 w-3" />
                          {exam.subjects} Subjects
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Top Performers</h3>
              <div className="h-48 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Student Performance Chart</p>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Subject-wise Results</h3>
              <div className="h-48 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Subject Performance Chart</p>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Exams;
