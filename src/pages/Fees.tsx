import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, DollarSign, Plus, Download, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Fees = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const feeRecords = [
    { student: "Rahul Kumar", class: "10-A", total: "₹50,000", paid: "₹30,000", due: "₹20,000", status: "Partial" },
    { student: "Priya Sharma", class: "10-A", total: "₹50,000", paid: "₹50,000", due: "₹0", status: "Paid" },
    { student: "Arjun Patel", class: "10-B", total: "₹50,000", paid: "₹25,000", due: "₹25,000", status: "Partial" },
    { student: "Ananya Singh", class: "9-A", total: "₹45,000", paid: "₹45,000", due: "₹0", status: "Paid" },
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
                <h1 className="text-2xl font-bold text-foreground">Fee Management</h1>
                <p className="text-sm text-muted-foreground">Track and manage fee payments</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Add Payment
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Collected</p>
                <DollarSign className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">₹1.45Cr</p>
              <p className="text-xs text-success mt-1">+18% vs last year</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Outstanding</p>
                <DollarSign className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold text-foreground">₹28.5L</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">This Month</p>
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">₹12.3L</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Collection Rate</p>
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">83.6%</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Collection Trend</h3>
              <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Monthly Collection Chart</p>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Payment Methods</h3>
              <div className="h-64 flex items-center justify-center border border-border rounded-lg bg-secondary/20">
                <p className="text-muted-foreground">Payment Distribution Pie Chart</p>
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Fee Records</h3>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Student Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Class</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Total Fee</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Paid</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Due</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {feeRecords.map((record, index) => (
                    <tr key={index} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{record.student}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{record.class}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{record.total}</td>
                      <td className="py-3 px-4 text-sm text-success">{record.paid}</td>
                      <td className="py-3 px-4 text-sm text-destructive">{record.due}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant="outline" 
                          className={record.status === "Paid" ? "bg-success/10 text-success" : "bg-accent/10 text-accent"}
                        >
                          {record.status}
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

export default Fees;
