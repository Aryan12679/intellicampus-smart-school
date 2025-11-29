import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, CalendarDays, Plus, Download } from "lucide-react";

const Timetable = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const schedule = [
    { time: "08:00 - 08:45", mon: "Math", tue: "Science", wed: "English", thu: "Hindi", fri: "Math" },
    { time: "08:45 - 09:30", mon: "Science", tue: "Math", wed: "Physics", thu: "Chemistry", fri: "Biology" },
    { time: "09:30 - 10:15", mon: "English", tue: "Hindi", wed: "Math", thu: "Science", fri: "English" },
    { time: "10:15 - 10:30", mon: "Break", tue: "Break", wed: "Break", thu: "Break", fri: "Break" },
    { time: "10:30 - 11:15", mon: "History", tue: "Geography", wed: "Civics", thu: "Economics", fri: "History" },
    { time: "11:15 - 12:00", mon: "Computer", tue: "PE", wed: "Art", thu: "Music", fri: "Computer" },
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
                <h1 className="text-2xl font-bold text-foreground">Timetable Management</h1>
                <p className="text-sm text-muted-foreground">Create and manage class schedules</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button className="bg-gradient-hero">
                <Plus className="h-4 w-4 mr-2" />
                Create Schedule
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="mb-6 flex items-center gap-4">
            <Button variant="outline">Class 10-A</Button>
            <Button variant="ghost">Class 10-B</Button>
            <Button variant="ghost">Class 9-A</Button>
            <Button variant="ghost">Class 9-B</Button>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-foreground">Weekly Timetable - Class 10-A</h3>
              <Button variant="outline" size="sm">
                <CalendarDays className="h-4 w-4 mr-2" />
                Academic Year 2024-25
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-foreground bg-secondary/30">Time</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-foreground bg-secondary/30">Monday</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-foreground bg-secondary/30">Tuesday</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-foreground bg-secondary/30">Wednesday</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-foreground bg-secondary/30">Thursday</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-foreground bg-secondary/30">Friday</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row, index) => (
                    <tr key={index} className="border-b border-border hover:bg-secondary/20">
                      <td className="py-4 px-4 text-sm font-medium text-foreground bg-secondary/10">{row.time}</td>
                      <td className={`py-4 px-4 text-center ${row.mon === 'Break' ? 'bg-accent/10' : ''}`}>
                        <div className="text-sm font-medium text-foreground">{row.mon}</div>
                      </td>
                      <td className={`py-4 px-4 text-center ${row.tue === 'Break' ? 'bg-accent/10' : ''}`}>
                        <div className="text-sm font-medium text-foreground">{row.tue}</div>
                      </td>
                      <td className={`py-4 px-4 text-center ${row.wed === 'Break' ? 'bg-accent/10' : ''}`}>
                        <div className="text-sm font-medium text-foreground">{row.wed}</div>
                      </td>
                      <td className={`py-4 px-4 text-center ${row.thu === 'Break' ? 'bg-accent/10' : ''}`}>
                        <div className="text-sm font-medium text-foreground">{row.thu}</div>
                      </td>
                      <td className={`py-4 px-4 text-center ${row.fri === 'Break' ? 'bg-accent/10' : ''}`}>
                        <div className="text-sm font-medium text-foreground">{row.fri}</div>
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

export default Timetable;
