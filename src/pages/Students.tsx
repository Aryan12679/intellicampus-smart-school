import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Search, UserPlus, Filter, Download, Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Students = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const students = [
    { id: "ST001", name: "Rahul Kumar", class: "10-A", rollNo: "15", phone: "+91 98765 43210", email: "rahul@example.com", status: "Active" },
    { id: "ST002", name: "Priya Sharma", class: "10-A", rollNo: "22", phone: "+91 98765 43211", email: "priya@example.com", status: "Active" },
    { id: "ST003", name: "Arjun Patel", class: "10-B", rollNo: "08", phone: "+91 98765 43212", email: "arjun@example.com", status: "Active" },
    { id: "ST004", name: "Ananya Singh", class: "9-A", rollNo: "12", phone: "+91 98765 43213", email: "ananya@example.com", status: "Active" },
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
                <h1 className="text-2xl font-bold text-foreground">Student Management</h1>
                <p className="text-sm text-muted-foreground">Manage student records and information</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <UserPlus className="h-4 w-4 mr-2" />
              Add New Student
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">Total Students</p>
              <p className="text-3xl font-bold text-foreground">2,847</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">New Admissions</p>
              <p className="text-3xl font-bold text-accent">156</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">Active Students</p>
              <p className="text-3xl font-bold text-success">2,801</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <p className="text-sm text-muted-foreground mb-1">Alumni</p>
              <p className="text-3xl font-bold text-primary">5,420</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search by name, ID, class..." className="pl-10" />
                </div>
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Class</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Roll No</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Contact</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm text-foreground">{student.id}</td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{student.name}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{student.class}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{student.rollNo}</td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-foreground">{student.phone}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                          {student.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">View Details</Button>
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

export default Students;
