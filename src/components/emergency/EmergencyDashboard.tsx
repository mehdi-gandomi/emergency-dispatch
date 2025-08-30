import { useState } from "react";
import { SoftphonePanel } from "./SoftphonePanel";
import { IncidentForm } from "./IncidentForm";
import { SideCards } from "./SideCards";
import { DispatcherSection } from "./DispatcherSection";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Clock, 
  Phone, 
  Settings, 
  Bell,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Zap
} from "lucide-react";

export const EmergencyDashboard = () => {
  const [isCallActive, setIsCallActive] = useState(false);
  const { toast } = useToast();

  const handleAnswerCall = () => {
    setIsCallActive(true);
    toast({
      title: "تماس پاسخ داده شد",
      description: "تماس اضطراری فعال است",
      className: "bg-active-call text-active-call-foreground",
    });
  };

  const handleEndCall = () => {
    setIsCallActive(false);
    toast({
      title: "تماس خاتمه یافت",
      description: "تماس اضطراری قطع شد",
      variant: "destructive",
    });
  };

  const handleHoldCall = () => {
    toast({
      title: "تماس در انتظار",
      description: "تماس در حالت انتظار قرار گرفت",
      className: "bg-warning text-warning-foreground",
    });
  };

  const handleMuteCall = () => {
    toast({
      title: "صدا قطع شد",
      description: "میکروفون خاموش شد",
      className: "bg-warning text-warning-foreground",
    });
  };

  const handleTransferCall = () => {
    toast({
      title: "انتقال تماس",
      description: "انتقال تماس آغاز شد",
    });
  };

  // Mock real-time data
  const currentTime = new Date().toLocaleTimeString('fa-IR');
  const activeIncidents = 3;
  const pendingCalls = 2;
  const operatorsOnline = 8;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Animated Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,68,68,.1)_25%,rgba(68,68,68,.1)_50%,transparent_50%,transparent_75%,rgba(68,68,68,.1)_75%)] bg-[length:8px_8px] animate-pulse"></div>
      </div>

      <div className="relative z-10 p-6 lg:p-8 space-y-8 lg:space-y-10  mx-auto">
        {/* Enhanced Header */}
        <header className="relative">
          {/* Glass Card Effect */}
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl p-6">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center space-x-6" dir="rtl">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-xl shadow-lg">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-right">
                    <h1 className="text-3xl px-4 md:text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-200 bg-clip-text text-transparent">
                      مرکز تماس اضطراری ۱۱۲
                    </h1>
                    <p className="text-slate-600 px-4 dark:text-slate-400 text-base md:text-lg">
                      کنسول اعزام و دریافت تماس
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Cards */}
              <div className="flex items-center gap-6">
                {/* Real-time Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 border border-emerald-200/50 rounded-xl p-4 text-center backdrop-blur-sm">
                    <div className="flex items-center justify-center mb-2">
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                      {activeIncidents}
                    </div>
                    <div className="text-sm text-emerald-600/80 dark:text-emerald-300/80">
                      حوادث فعال
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/10 border border-amber-200/50 rounded-xl p-4 text-center backdrop-blur-sm">
                    <div className="flex items-center justify-center mb-2">
                      <Phone className="h-5 w-5 text-amber-600" />
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-amber-700 dark:text-amber-400">
                      {pendingCalls}
                    </div>
                    <div className="text-sm text-amber-600/80 dark:text-amber-300/80">
                      تماس در انتظار
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-200/50 rounded-xl p-4 text-center backdrop-blur-sm">
                    <div className="flex items-center justify-center mb-2">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-blue-700 dark:text-blue-400">
                      {operatorsOnline}
                    </div>
                    <div className="text-sm text-blue-600/80 dark:text-blue-300/80">
                      اپراتور آنلاین
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-200/50 rounded-xl p-4 text-center backdrop-blur-sm">
                    <div className="flex items-center justify-center mb-2">
                      <Clock className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="text-base md:text-lg font-bold text-purple-700 dark:text-purple-400 font-mono">
                      {currentTime}
                    </div>
                    <div className="text-sm text-purple-600/80 dark:text-purple-300/80">
                      زمان فعلی
                    </div>
                  </div>
                </div>

                {/* Operator Info */}
                <div className="bg-white/50 dark:bg-slate-700/50 rounded-xl p-4 backdrop-blur-sm border border-white/20">
                  <div className="flex items-center space-x-4" dir="rtl">
                    <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-2 rounded-lg">
                      <Activity className="h-5 w-5 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-600 dark:text-slate-400">شناسه اپراتور</div>
                      <div className="font-bold text-lg px-2">OP-001</div>
                      <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-1 animate-pulse"></div>
                        <span className="px-2">شیفت روز - فعال</span>
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-white/50 hover:bg-white/80 dark:bg-slate-700/50 dark:hover:bg-slate-600/80 backdrop-blur-sm border-white/20 transition-all duration-200"
                  >
                    <Bell className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="bg-white/50 hover:bg-white/80 dark:bg-slate-700/50 dark:hover:bg-slate-600/80 backdrop-blur-sm border-white/20 transition-all duration-200"
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Status Bar */}
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2 rounded-full shadow-lg flex items-center space-x-2 animate-gentle-pulse">
              <Zap className="h-4 w-4" />
              <span className="text-sm font-medium">سیستم آماده دریافت تماس</span>
            </div>
          </div>
        </header>
        
        {/* Main Dashboard Grid - RTL order: Softphone (right), Form (center), Side (left) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8" dir="rtl">
          {/* Softphone Panel - Right on desktop */}
          <div className="xl:col-span-1 order-1 lg:order-1 sticky top-6 self-start">
            <SoftphonePanel
              isCallActive={isCallActive}
              onAnswerCall={handleAnswerCall}
              onEndCall={handleEndCall}
              onHoldCall={handleHoldCall}
              onMuteCall={handleMuteCall}
              onTransferCall={handleTransferCall}
            />
          </div>

          {/* Incident Form - Center */}
          <div className="xl:col-span-2 order-3 lg:order-2">
            <IncidentForm />
          </div>

          {/* Side Cards - Left on desktop */}
          <div className="xl:col-span-1 order-2 lg:order-3">
            <SideCards />
          </div>
        </div>

        {/* Dispatcher Section - Bottom */}
        <div className="w-full">
          <DispatcherSection />
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-2xl rounded-2xl px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <AlertTriangle className="h-6 w-6 mr-2" />
            تماس اضطراری جدید
          </Button>
        </div>
      </div>
    </div>
  );
};