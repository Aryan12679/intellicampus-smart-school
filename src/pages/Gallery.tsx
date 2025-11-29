import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Plus, Calendar, Image, Video } from "lucide-react";

const Gallery = () => {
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
                <h1 className="text-2xl font-bold text-foreground">Gallery & Events</h1>
                <p className="text-sm text-muted-foreground">Manage school events and media</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Event
              </Button>
              <Button className="bg-gradient-hero">
                <Plus className="h-4 w-4 mr-2" />
                Upload Media
              </Button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Total Events</p>
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">156</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Photos</p>
                <Image className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">2,847</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Videos</p>
                <Video className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">342</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Upcoming Events</h3>
            <div className="space-y-4">
              {[
                { title: "Annual Sports Day", date: "December 15, 2024", time: "9:00 AM", venue: "Main Ground" },
                { title: "Parent-Teacher Meeting", date: "December 20, 2024", time: "10:00 AM", venue: "School Auditorium" },
                { title: "Science Exhibition", date: "January 10, 2025", time: "11:00 AM", venue: "Science Block" },
              ].map((event, index) => (
                <div key={index} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <div className="text-center min-w-[60px]">
                        <div className="text-2xl font-bold text-primary">{event.date.split(' ')[1].replace(',', '')}</div>
                        <div className="text-xs text-muted-foreground uppercase">{event.date.split(' ')[0]}</div>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-foreground mb-1">{event.title}</h4>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {event.time}
                          </span>
                          <span>{event.venue}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Recent Photos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="aspect-square rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer flex items-center justify-center border border-border">
                  <Image className="h-12 w-12 text-muted-foreground" />
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">View All Photos</Button>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Gallery;
