import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Sidebar } from "@/components/Sidebar";
import { useState } from "react";
import { Menu, MessageSquare, Send, Mail, Phone, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Messages = () => {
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
                <h1 className="text-2xl font-bold text-foreground">Communication Hub</h1>
                <p className="text-sm text-muted-foreground">Send messages to parents, students, and staff</p>
              </div>
            </div>
            <Button className="bg-gradient-hero">
              <Send className="h-4 w-4 mr-2" />
              Compose Message
            </Button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Messages Sent Today</p>
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">342</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">SMS Sent</p>
                <Phone className="h-5 w-5 text-accent" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,847</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">Emails Sent</p>
                <Mail className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">2,145</p>
            </Card>
            <Card className="p-4 bg-gradient-card border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-muted-foreground">WhatsApp Messages</p>
                <MessageCircle className="h-5 w-5 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground">1,523</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Send</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Recipients</label>
                  <select className="w-full p-2 rounded-md border border-border bg-background text-foreground">
                    <option>All Parents</option>
                    <option>All Students</option>
                    <option>All Staff</option>
                    <option>Class 10-A</option>
                    <option>Class 10-B</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Channel</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="justify-start">
                      <Phone className="h-4 w-4 mr-2" />
                      SMS
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Email
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp
                    </Button>
                    <Button variant="outline" className="justify-start">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      In-App
                    </Button>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
                  <Textarea placeholder="Type your message here..." rows={4} />
                </div>
                <Button className="w-full bg-gradient-hero">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-card border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Messages</h3>
              <div className="space-y-3">
                {[
                  { title: "Fee Reminder - December", recipients: "All Parents", channel: "SMS", time: "2 hours ago" },
                  { title: "Exam Schedule Update", recipients: "Class 10 Students", channel: "Email", time: "5 hours ago" },
                  { title: "Parent-Teacher Meeting Notice", recipients: "All Parents", channel: "WhatsApp", time: "1 day ago" },
                  { title: "Holiday Notification", recipients: "All Users", channel: "In-App", time: "2 days ago" },
                ].map((msg, index) => (
                  <div key={index} className="p-4 rounded-lg bg-secondary/30">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-sm font-medium text-foreground">{msg.title}</p>
                      <Badge variant="outline" className="text-xs">{msg.channel}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{msg.recipients}</p>
                    <p className="text-xs text-muted-foreground">{msg.time}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="p-6 bg-gradient-card border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Message Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Fee Reminder",
                "Attendance Alert",
                "Exam Notification",
                "Event Announcement",
                "Holiday Notice",
                "General Update"
              ].map((template, index) => (
                <Button key={index} variant="outline" className="justify-start h-auto py-3">
                  <MessageSquare className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-left">{template}</span>
                </Button>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Messages;
