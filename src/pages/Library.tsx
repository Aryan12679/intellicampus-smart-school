import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Search, BookOpen, Plus, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Library = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const books = [
    { id: 1, title: "Advanced Mathematics - Class 10", category: "Textbook", available: 45, total: 50, borrowed: 5 },
    { id: 2, title: "Science Practical Guide", category: "Reference", available: 28, total: 30, borrowed: 2 },
    { id: 3, title: "English Literature Collection", category: "Literature", available: 35, total: 40, borrowed: 5 },
    { id: 4, title: "Indian History - Modern Era", category: "History", available: 42, total: 45, borrowed: 3 },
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
                <h1 className="text-2xl font-bold text-foreground">E-Library</h1>
                <p className="text-sm text-muted-foreground">Manage books and digital resources</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Add Book
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Books</p>
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">12,450</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Books Issued</p>
                <BookOpen className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,847</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Available</p>
                <BookOpen className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">10,603</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Active Members</p>
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">2,145</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by title, author, ISBN..." className="pl-10" />
              </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Book Title</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Category</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Available</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Total Copies</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{book.title}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-xs">{book.category}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground">{book.available}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{book.total}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                          Available
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">Issue</Button>
                          <Button variant="ghost" size="sm">Details</Button>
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

export default Library;
