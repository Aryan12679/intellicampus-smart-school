import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Award, Plus, Download } from "lucide-react";

const Certificates = () => {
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
                <h1 className="text-2xl font-bold text-foreground">Certificates</h1>
                <p className="text-sm text-muted-foreground">Generate and manage certificates</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Generate Certificate
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Issued</p>
                <Award className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">4,523</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">This Month</p>
                <Award className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">186</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Transfer Certificates</p>
                <Award className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">342</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Achievement Certificates</p>
                <Award className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,247</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Certificate Types</h3>
              <div className="space-y-3">
                {[
                  "Transfer Certificate (TC)",
                  "Bonafide Certificate",
                  "Character Certificate",
                  "Achievement Certificate",
                  "Participation Certificate",
                  "Course Completion Certificate"
                ].map((type, index) => (
                  <div key={index} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">{type}</span>
                    </div>
                    <Button variant="ghost" size="sm">Use Template</Button>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Certificates</h3>
              <div className="space-y-3">
                {[
                  { student: "Rahul Kumar", type: "Transfer Certificate", date: "Dec 14, 2024" },
                  { student: "Priya Sharma", type: "Achievement Award", date: "Dec 13, 2024" },
                  { student: "Arjun Patel", type: "Bonafide Certificate", date: "Dec 12, 2024" },
                  { student: "Ananya Singh", type: "Participation Certificate", date: "Dec 11, 2024" },
                ].map((cert, index) => (
                  <div key={index} className="p-4 rounded-lg bg-secondary/30">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{cert.student}</p>
                        <p className="text-xs text-muted-foreground">{cert.type}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">{cert.date}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Certificates;
