import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, FileText, Download, Award, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Reports = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const reportCards = [
    { student: "Rahul Kumar", class: "10-A", rollNo: "15", percentage: 87.5, grade: "A", rank: 5 },
    { student: "Priya Sharma", class: "10-A", rollNo: "22", percentage: 92.3, grade: "A+", rank: 1 },
    { student: "Arjun Patel", class: "10-A", rollNo: "08", percentage: 85.2, grade: "A", rank: 8 },
    { student: "Ananya Singh", class: "10-A", rollNo: "12", percentage: 90.1, grade: "A+", rank: 3 },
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
                <h1 className="text-2xl font-bold text-foreground">Report Cards</h1>
                <p className="text-sm text-muted-foreground">Generate and manage student report cards</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <FileText className="h-4 w-4 mr-2" />
              Generate Reports
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Report Cards Generated</p>
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">2,847</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Average Percentage</p>
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">84.7%</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Top Performers</p>
                <Award className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">342</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Pass Rate</p>
                <Award className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">96.2%</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Class 10-A Report Cards - Term 2</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export All
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Student Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Class</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Roll No</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Percentage</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Grade</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Rank</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reportCards.map((report, index) => (
                    <tr key={index} className="border-b border-border hover:bg-secondary/30">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{report.student}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{report.class}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{report.rollNo}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{report.percentage}%</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className={report.grade.includes('+') ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
                          {report.grade}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground">{report.rank}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">View</Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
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

export default Reports;
