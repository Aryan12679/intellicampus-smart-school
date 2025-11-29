import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  GraduationCap,
  Users,
  UserCog,
  Calendar,
  BookOpen,
  FileText,
  ClipboardCheck,
  Video,
  Library,
  DollarSign,
  Package,
  Bus,
  CreditCard,
  Award,
  MessageSquare,
  Camera,
  CalendarDays,
  Settings,
  BarChart3,
  Home,
  ChevronLeft,
  X
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
}

export function Sidebar({ open, onToggle }: SidebarProps) {
  const location = useLocation();

  const navigationGroups = [
    {
      title: "Main",
      items: [
        { icon: Home, label: "Dashboard", href: "/dashboard" },
        { icon: BarChart3, label: "Analytics", href: "/analytics" }
      ]
    },
    {
      title: "Management",
      items: [
        { icon: Users, label: "Student Management", href: "/students" },
        { icon: UserCog, label: "Staff Management", href: "/staff" },
        { icon: Calendar, label: "Attendance", href: "/attendance" },
        { icon: CalendarDays, label: "Timetable", href: "/timetable" }
      ]
    },
    {
      title: "Academics",
      items: [
        { icon: BookOpen, label: "Academic Management", href: "/academics" },
        { icon: FileText, label: "Homework & Assignments", href: "/homework" },
        { icon: ClipboardCheck, label: "Exams & Results", href: "/exams" },
        { icon: Award, label: "Report Cards", href: "/reports" }
      ]
    },
    {
      title: "Learning",
      items: [
        { icon: Video, label: "Live Classes", href: "/live-classes" },
        { icon: Library, label: "E-Library", href: "/library" },
        { icon: BookOpen, label: "Digital Content", href: "/content" }
      ]
    },
    {
      title: "Finance",
      items: [
        { icon: DollarSign, label: "Fee Management", href: "/fees" },
        { icon: CreditCard, label: "Online Payments", href: "/payments" },
        { icon: Package, label: "Inventory", href: "/inventory" }
      ]
    },
    {
      title: "Operations",
      items: [
        { icon: Bus, label: "Transport", href: "/transport" },
        { icon: CreditCard, label: "ID Cards & Passes", href: "/id-cards" },
        { icon: Award, label: "Certificates", href: "/certificates" }
      ]
    },
    {
      title: "Communication",
      items: [
        { icon: MessageSquare, label: "Messages", href: "/messages" },
        { icon: Camera, label: "Gallery & Events", href: "/gallery" }
      ]
    },
    {
      title: "System",
      items: [
        { icon: Settings, label: "Settings", href: "/settings" }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 z-50",
          open ? "w-64" : "w-0 md:w-16"
        )}
      >
        {/* Header */}
        <div className="h-16 border-b border-sidebar-border flex items-center justify-between px-4">
          {open && (
            <>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-sidebar-primary-foreground" />
                </div>
                <span className="font-bold text-lg">IntelliCampus</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggle}
                className="h-8 w-8 md:hidden"
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          )}
          {!open && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="h-8 w-8 mx-auto hidden md:flex"
            >
              <ChevronLeft className="h-4 w-4 rotate-180" />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <ScrollArea className="h-[calc(100vh-4rem)]">
          <div className="p-4 space-y-6">
            {navigationGroups.map((group, groupIndex) => (
              <div key={groupIndex}>
                {open && (
                  <h3 className="text-xs font-semibold text-sidebar-foreground/60 uppercase tracking-wider mb-2 px-2">
                    {group.title}
                  </h3>
                )}
                <div className="space-y-1">
                  {group.items.map((item, itemIndex) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link key={itemIndex} to={item.href}>
                        <Button
                          variant="ghost"
                          className={cn(
                            "w-full justify-start gap-3 h-10",
                            isActive
                              ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                              : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            !open && "justify-center px-0"
                          )}
                        >
                          <item.icon className="h-5 w-5 flex-shrink-0" />
                          {open && <span className="truncate">{item.label}</span>}
                        </Button>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </aside>
    </>
  );
}
