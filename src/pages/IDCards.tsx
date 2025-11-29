import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, CreditCard, Plus, Download, Users } from "lucide-react";

const IDCards = () => {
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
                <h1 className="text-2xl font-bold text-foreground">ID Cards & Gate Passes</h1>
                <p className="text-sm text-muted-foreground">Generate and manage identification</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Generate ID Cards
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Student ID Cards</p>
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">2,847</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Staff ID Cards</p>
                <CreditCard className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">184</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Gate Passes Today</p>
                <Users className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">45</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Visitor Passes</p>
                <Users className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">23</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">ID Card Templates</h3>
              <div className="space-y-3">
                {["Student ID Card - Primary", "Student ID Card - Secondary", "Staff ID Card", "Visitor Pass"].map((template, index) => (
                  <div key={index} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-foreground">{template}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">Preview</Button>
                      <Button variant="ghost" size="sm">Use</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Gate Passes</h3>
              <div className="space-y-3">
                {[
                  { name: "Rahul Kumar", class: "10-A", time: "2:30 PM", reason: "Doctor's Appointment" },
                  { name: "Priya Sharma", class: "9-B", time: "1:45 PM", reason: "Family Emergency" },
                  { name: "Arjun Patel", class: "10-A", time: "12:00 PM", reason: "Early Dismissal" },
                ].map((pass, index) => (
                  <div key={index} className="p-4 rounded-lg bg-secondary/30">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">{pass.name}</p>
                        <p className="text-xs text-muted-foreground">{pass.class}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{pass.time}</span>
                    </div>
                    <p className="text-xs text-foreground">{pass.reason}</p>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Download className="h-4 w-4 mr-2" />
                Export Today's Passes
              </Button>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default IDCards;
