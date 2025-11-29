import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Package, Plus, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Inventory = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const items = [
    { id: 1, name: "Lab Equipment - Microscopes", category: "Science Lab", quantity: 45, status: "In Stock" },
    { id: 2, name: "Sports Equipment - Cricket Bats", category: "Sports", quantity: 12, status: "Low Stock" },
    { id: 3, name: "Stationery - Notebooks", category: "Stationery", quantity: 5000, status: "In Stock" },
    { id: 4, name: "Furniture - Desks", category: "Furniture", quantity: 2, status: "Low Stock" },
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
                <h1 className="text-2xl font-bold text-foreground">Inventory Management</h1>
                <p className="text-sm text-muted-foreground">Track school assets and supplies</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Items</p>
                <Package className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,842</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Categories</p>
                <Package className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">24</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <AlertCircle className="h-5 w-5 text-destructive" />
              </div>
              <p className="text-3xl font-bold text-foreground">12</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Value</p>
                <Package className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">₹42.5L</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Inventory Items</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Item Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Category</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Quantity</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{item.name}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-xs">{item.category}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground">{item.quantity}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          variant="outline" 
                          className={item.status === "In Stock" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}
                        >
                          {item.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm">View History</Button>
                        </div>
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

export default Inventory;
