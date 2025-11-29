import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, CreditCard, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Payments = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const transactions = [
    { id: "TXN001", student: "Rahul Kumar", amount: "₹15,000", method: "UPI", date: "Dec 14, 2024", status: "Success" },
    { id: "TXN002", student: "Priya Sharma", amount: "₹25,000", method: "Card", date: "Dec 14, 2024", status: "Success" },
    { id: "TXN003", student: "Arjun Patel", amount: "₹10,000", method: "Net Banking", date: "Dec 13, 2024", status: "Pending" },
    { id: "TXN004", student: "Ananya Singh", amount: "₹20,000", method: "UPI", date: "Dec 13, 2024", status: "Success" },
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
                <h1 className="text-2xl font-bold text-foreground">Online Payments</h1>
                <p className="text-sm text-muted-foreground">Track online fee transactions</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Today's Transactions</p>
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">142</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Successful</p>
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">138</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Pending</p>
                <Clock className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">4</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">₹12.3L</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Recent Transactions</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Transaction ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Student Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Payment Method</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn) => (
                    <tr key={txn.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm font-mono text-foreground">{txn.id}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{txn.student}</td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{txn.amount}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{txn.method}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{txn.date}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant="outline" 
                          className={txn.status === "Success" ? "bg-success/10 text-success" : "bg-accent/10 text-accent"}
                        >
                          {txn.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm">View Receipt</Button>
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

export default Payments;
