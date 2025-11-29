import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  GraduationCap, 
  Users, 
  BookOpen, 
  Calendar, 
  DollarSign, 
  Bus,
  Award,
  MessageSquare,
  BarChart3,
  Shield,
  Cloud,
  Smartphone,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: Users,
      title: "Student & Staff Management",
      description: "Complete profiles, records, and tracking for all stakeholders"
    },
    {
      icon: Calendar,
      title: "Attendance & Timetable",
      description: "Automated attendance tracking with intelligent scheduling"
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      description: "Exams, assignments, report cards, and grading systems"
    },
    {
      icon: GraduationCap,
      title: "Live Classes & e-Learning",
      description: "Digital classrooms with video content and resources"
    },
    {
      icon: DollarSign,
      title: "Fee & Finance Management",
      description: "Online payments, invoicing, and financial tracking"
    },
    {
      icon: Bus,
      title: "Transport Management",
      description: "GPS tracking, route optimization, and driver management"
    },
    {
      icon: MessageSquare,
      title: "Communication Hub",
      description: "SMS, email, WhatsApp, and in-app messaging"
    },
    {
      icon: Award,
      title: "Certificates & IDs",
      description: "Digital certificates, ID cards, and gate passes"
    }
  ];

  const stats = [
    { value: "100+", label: "Modules" },
    { value: "4", label: "Mobile Apps" },
    { value: "100%", label: "Cloud-Based" },
    { value: "24/7", label: "Support" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 bg-gradient-hero rounded-lg flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">IntelliCampus</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#modules" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Modules</a>
            <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Benefits</a>
            <Link to="/dashboard">
              <Button variant="outline" size="sm">Login</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm" className="bg-gradient-hero">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-success/5" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-4 animate-in fade-in slide-in-from-bottom-3 duration-700">
              <Cloud className="h-4 w-4" />
              <span>100% Cloud-Based Solution</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Transform Your School Into a{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">Smart Digital Campus</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              Complete ERP solution with 100+ modules for Indian schools. Manage academics, administration, finance, and communication from one powerful platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-hero text-lg px-8 h-14 group">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14">
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 animate-in fade-in slide-in-from-bottom-7 duration-700 delay-500">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Everything Your School Needs
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive modules designed specifically for Indian schools
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 bg-gradient-card border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <feature.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                Why Choose IntelliCampus?
              </h2>
              <p className="text-xl text-muted-foreground">
                Built specifically for Indian schools with powerful features and intuitive design
              </p>
              <div className="space-y-4 pt-4">
                {[
                  "100% Cloud-based - No hardware needed",
                  "Multi-school & multi-branch support",
                  "Mobile apps for all stakeholders",
                  "Real-time communication & notifications",
                  "Secure data with automatic backups",
                  "Regular updates & dedicated support",
                  "Scalable from small to large schools",
                  "Customizable to your needs"
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero rounded-3xl blur-3xl opacity-20" />
              <Card className="relative p-8 bg-gradient-card border-border shadow-xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-accent flex items-center justify-center">
                      <Smartphone className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">4 Mobile Apps</h4>
                      <p className="text-sm text-muted-foreground">For admin, teachers, parents & drivers</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center">
                      <BarChart3 className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Real-time Analytics</h4>
                      <p className="text-sm text-muted-foreground">Track every metric that matters</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-success flex items-center justify-center">
                      <Shield className="h-6 w-6 text-success-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Bank-level Security</h4>
                      <p className="text-sm text-muted-foreground">Your data is always protected</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTMwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMCA2MGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-10" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">
              Ready to Transform Your School?
            </h2>
            <p className="text-xl text-primary-foreground/90">
              Join hundreds of schools already using IntelliCampus to go 100% digital
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="text-lg px-8 h-14 group">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 h-14 bg-transparent text-primary-foreground border-primary-foreground/20 hover:bg-primary-foreground/10">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-gradient-hero rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">IntelliCampus</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 IntelliCampus. Empowering schools across India.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
