import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Students from "./pages/Students";
import Staff from "./pages/Staff";
import Attendance from "./pages/Attendance";
import Timetable from "./pages/Timetable";
import Academics from "./pages/Academics";
import Homework from "./pages/Homework";
import Exams from "./pages/Exams";
import Reports from "./pages/Reports";
import LiveClasses from "./pages/LiveClasses";
import Library from "./pages/Library";
import DigitalContent from "./pages/DigitalContent";
import Fees from "./pages/Fees";
import Payments from "./pages/Payments";
import Inventory from "./pages/Inventory";
import Transport from "./pages/Transport";
import IDCards from "./pages/IDCards";
import Certificates from "./pages/Certificates";
import Messages from "./pages/Messages";
import Gallery from "./pages/Gallery";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/students" element={<Students />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/timetable" element={<Timetable />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/homework" element={<Homework />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/live-classes" element={<LiveClasses />} />
          <Route path="/library" element={<Library />} />
          <Route path="/content" element={<DigitalContent />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/id-cards" element={<IDCards />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
