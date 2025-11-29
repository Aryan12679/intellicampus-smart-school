import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, Plus, Video, FileText, Image, Headphones } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const DigitalContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const content = [
    { id: 1, title: "Algebra Basics - Video Lecture", type: "Video", subject: "Mathematics", class: "10-A", views: 342 },
    { id: 2, title: "Photosynthesis Worksheet", type: "Document", subject: "Biology", class: "10-A", views: 287 },
    { id: 3, title: "English Grammar Podcast", type: "Audio", subject: "English", class: "9-A", views: 156 },
    { id: 4, title: "Historical Timeline Infographic", type: "Image", subject: "History", class: "10-B", views: 203 },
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
                <h1 className="text-2xl font-bold text-foreground">Digital Content</h1>
                <p className="text-sm text-muted-foreground">Manage learning resources and materials</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Plus className="h-4 w-4 mr-2" />
              Upload Content
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Videos</p>
                <Video className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">842</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Documents</p>
                <FileText className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,247</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Images</p>
                <Image className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">523</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Audio</p>
                <Headphones className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">186</p>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Recent Content</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {content.map((item) => (
                <div key={item.id} className="p-4 rounded-lg border border-border hover:bg-secondary/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {item.type === "Video" && <Video className="h-6 w-6 text-primary" />}
                      {item.type === "Document" && <FileText className="h-6 w-6 text-accent" />}
                      {item.type === "Audio" && <Headphones className="h-6 w-6 text-success" />}
                      {item.type === "Image" && <Image className="h-6 w-6 text-accent" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-foreground mb-2 line-clamp-2">{item.title}</h4>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">{item.class}</Badge>
                        <Badge variant="outline" className="text-xs">{item.subject}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.views} views</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border">
                    <Button variant="ghost" size="sm" className="w-full">View Content</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default DigitalContent;
