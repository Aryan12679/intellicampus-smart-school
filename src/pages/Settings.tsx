import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Settings as SettingsIcon, Save, School, Users, Bell, Shield } from "lucide-react";

const Settings = () => {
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
                <h1 className="text-2xl font-bold text-foreground">System Settings</h1>
                <p className="text-sm text-muted-foreground">Configure school and system preferences</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <Card className="p-6 bg-gradient-card border-border hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <School className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">School Info</h3>
              </div>
              <p className="text-sm text-muted-foreground">Manage school name, address, and contact details</p>
            </Card>

            <Card className="p-6 bg-gradient-card border-border hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">User Roles</h3>
              </div>
              <p className="text-sm text-muted-foreground">Configure permissions and access levels</p>
            </Card>

            <Card className="p-6 bg-gradient-card border-border hover:shadow-lg transition-all cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <Bell className="h-6 w-6 text-success" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
              </div>
              <p className="text-sm text-muted-foreground">Set up SMS, email, and push notifications</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-card border-border">
              <div className="flex items-center gap-3 mb-6">
                <School className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">School Information</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">School Name</label>
                  <Input defaultValue="Delhi Public School" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">School Code</label>
                  <Input defaultValue="DPS-2024" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Contact Email</label>
                  <Input type="email" defaultValue="info@dpsschool.edu" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Phone Number</label>
                  <Input type="tel" defaultValue="+91 11 2234 5678" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Address</label>
                  <Input defaultValue="Sector 12, New Delhi, 110001" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Academic Settings</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Current Academic Year</label>
                  <Input defaultValue="2024-2025" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Current Term</label>
                  <select className="w-full p-2 rounded-md border border-border bg-background text-foreground">
                    <option>Term 1</option>
                    <option selected>Term 2</option>
                    <option>Term 3</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Academic Year Start Date</label>
                  <Input type="date" defaultValue="2024-04-01" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Academic Year End Date</label>
                  <Input type="date" defaultValue="2025-03-31" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Working Days</label>
                  <Input type="number" defaultValue="210" />
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
