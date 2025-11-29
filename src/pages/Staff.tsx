import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Search, UserPlus, Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Staff = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const staffMembers = [
    { id: "EMP001", name: "Dr. Rajesh Kumar", role: "Principal", department: "Administration", phone: "+91 98765 00001", status: "Active" },
    { id: "EMP002", name: "Mrs. Sunita Sharma", role: "Vice Principal", department: "Administration", phone: "+91 98765 00002", status: "Active" },
    { id: "EMP003", name: "Mr. Vikram Singh", role: "Math Teacher", department: "Mathematics", phone: "+91 98765 00003", status: "Active" },
    { id: "EMP004", name: "Ms. Priya Patel", role: "Science Teacher", department: "Science", phone: "+91 98765 00004", status: "Active" },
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
                <h1 className="text-2xl font-bold text-foreground">Staff Management</h1>
                <p className="text-sm text-muted-foreground">Manage teaching and non-teaching staff</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Staff Member
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Staff</p>
              <p className="text-3xl font-bold text-foreground">184</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">Teaching Staff</p>
              <p className="text-3xl font-bold text-primary">142</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">Non-Teaching</p>
              <p className="text-3xl font-bold text-accent">42</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">On Leave</p>
              <p className="text-3xl font-bold text-destructive">5</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search staff by name, ID, department..." className="pl-10" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Department</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Contact</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {staffMembers.map((staff) => (
                    <tr key={staff.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm text-foreground">{staff.id}</td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{staff.name}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{staff.role}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{staff.department}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-foreground">{staff.phone}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                          {staff.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">View Profile</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Staff;
