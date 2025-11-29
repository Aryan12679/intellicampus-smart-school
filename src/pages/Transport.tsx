import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Bus, Plus, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Transport = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const buses = [
    { id: "BUS-01", route: "Route A - Sector 1 to School", driver: "Mr. Ravi Kumar", students: 45, status: "Active" },
    { id: "BUS-02", route: "Route B - Sector 5 to School", driver: "Mr. Suresh Patel", students: 42, status: "Active" },
    { id: "BUS-03", route: "Route C - Downtown to School", driver: "Mr. Amit Shah", students: 38, status: "Maintenance" },
    { id: "BUS-04", route: "Route D - Highway to School", driver: "Mr. Vijay Singh", students: 40, status: "Active" },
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
                <h1 className="text-2xl font-bold text-foreground">Transport Management</h1>
                <p className="text-sm text-muted-foreground">Manage school buses and routes</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Add Bus/Route
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Buses</p>
                <Bus className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">24</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Active Routes</p>
                <MapPin className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">18</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Students Using Transport</p>
                <Users className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,247</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Drivers</p>
                <Users className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">28</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Bus Fleet Status</h3>
            <div className="space-y-4">
              {buses.map((bus) => (
                <div key={bus.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Bus className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-1">{bus.id}</h4>
                        <div className="flex items-center gap-2 mb-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm text-foreground">{bus.route}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>Driver: {bus.driver}</span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {bus.students} students
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge 
                        variant="outline" 
                        className={bus.status === "Active" ? "bg-success/10 text-success" : "bg-accent/10 text-accent"}
                      >
                        {bus.status}
                      </Badge>
                      <Button variant="outline" size="sm">Track Live</Button>
                      <Button variant="ghost" size="sm">Details</Button>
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

export default Transport;
