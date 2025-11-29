import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Plus, FileText, Clock, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Homework = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const assignments = [
    { id: 1, title: "Math Chapter 5 - Algebra", class: "10-A", subject: "Mathematics", dueDate: "Dec 18, 2024", status: "Active", submissions: "42/45" },
    { id: 2, title: "Science Project - Photosynthesis", class: "10-A", subject: "Biology", dueDate: "Dec 20, 2024", status: "Active", submissions: "38/45" },
    { id: 3, title: "English Essay - Climate Change", class: "10-B", subject: "English", dueDate: "Dec 17, 2024", status: "Active", submissions: "40/42" },
    { id: 4, title: "History Assignment - Independence", class: "9-A", subject: "History", dueDate: "Dec 22, 2024", status: "Active", submissions: "35/48" },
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
                <h1 className="text-2xl font-bold text-foreground">Homework & Assignments</h1>
                <p className="text-sm text-muted-foreground">Create and track homework assignments</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Create Assignment
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Active Assignments</p>
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">127</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Pending Review</p>
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">342</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Reviewed</p>
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,248</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Submission Rate</p>
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">89.2%</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Recent Assignments</h3>
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-foreground mb-2">{assignment.title}</h4>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{assignment.class}</Badge>
                        <Badge variant="outline" className="text-xs">{assignment.subject}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Due: {assignment.dueDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          Submissions: {assignment.submissions}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">View Submissions</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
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

export default Homework;
