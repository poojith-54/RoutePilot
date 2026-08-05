import React, { useState } from 'react';
import { 
  Clock, 
  IndianRupee, 
  Leaf, 
  TrendingUp, 
  AlertTriangle, 
  Sun, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Zap, 
  Navigation,
  Calendar,
  Share2,
  Bookmark,
  ShieldCheck,
  Activity,
  ChevronRight
} from 'lucide-react';
import { RouteOption, TrafficAlert, UserProfile, WeatherInfo, CommuteHistoryItem } from '../types';
import { InteractiveMap } from './InteractiveMap';

interface DashboardWidgetsProps {
  user: UserProfile;
  todayRoute: RouteOption;
  trafficAlerts: TrafficAlert[];
  weather: WeatherInfo;
  recentHistory: CommuteHistoryItem[];
  onOpenPlanner: () => void;
  onOpenSaved: () => void;
  onOpenCarpools: () => void;
  onLogCommute: (route: RouteOption) => void;
}

export const DashboardWidgets: React.FC<DashboardWidgetsProps> = ({
  user,
  todayRoute,
  trafficAlerts,
  weather,
  recentHistory,
  onOpenPlanner,
  onOpenSaved,
  onOpenCarpools,
  onLogCommute,
}) => {
  const [loggedToday, setLoggedToday] = useState(false);

  const handleQuickLog = () => {
    onLogCommute(todayRoute);
    setLoggedToday(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: AI Smart Greeting & Quick Action */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -top-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>Smart Commute AI Active</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Good Morning, {user.name.split(' ')[0]} 👋
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Your AI Commute Optimizer has analyzed today's traffic on Central Expressway. Switching to <span className="text-emerald-400 font-semibold">{todayRoute.title}</span> saves you <span className="text-cyan-400 font-semibold">{todayRoute.weeklyTimeSavedHours} hrs this week</span> and reduces your carbon footprint by <span className="text-emerald-400 font-semibold">{todayRoute.co2SavingsPercent}%</span>.
            </p>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={onOpenPlanner}
              className="flex-1 md:flex-initial px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-500 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Navigation className="w-4 h-4 transform -rotate-45 fill-slate-950" />
              <span>Plan Custom Route</span>
            </button>
            <button
              onClick={onOpenCarpools}
              className="px-4 py-3 rounded-xl bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-800 font-semibold text-sm transition-all flex items-center justify-center space-x-2"
            >
              <span>Carpool Match</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Weekly Time Saved */}
        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 shadow-md relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Weekly Time Saved</span>
            <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white tracking-tight">4.5 <span className="text-sm font-normal text-slate-400">hrs</span></span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +18% vs avg
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Bypassed 32 mins of surface gridlock this week</p>
        </div>

        {/* Metric 2: Monthly Cost Saved */}
        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 shadow-md relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Monthly Cost Saved</span>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white tracking-tight">₹3,200 <span className="text-sm font-normal text-slate-400">/mo</span></span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> ₹38k /yr
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Gas, toll road, and parking fees avoided</p>
        </div>

        {/* Metric 3: Carbon Emissions Reduced */}
        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 shadow-md relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">CO₂ Reduced</span>
            <div className="p-2.5 rounded-lg bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Leaf className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white tracking-tight">42.8 <span className="text-sm font-normal text-slate-400">kg</span></span>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
              78% Less
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Equivalent to planting 2 trees each month</p>
        </div>

        {/* Metric 4: Commute Stress Score */}
        <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 shadow-md relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Commute Stress Index</span>
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-emerald-400 tracking-tight">2.0 <span className="text-sm font-normal text-slate-400">/ 10</span></span>
            <span className="text-xs font-semibold text-emerald-400">Low Stress</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">Smooth transit transfers & zero driving road-rage</p>
        </div>

      </div>

      {/* Main Grid: Recommended Route & Live Conditions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 Cols): Recommended Route Map & Segment Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20">
                  Recommended For Today ({todayRoute.recommendedDepartureTime})
                </span>
                <h2 className="text-xl font-bold text-white mt-2 flex items-center gap-2">
                  <span>{todayRoute.title}</span>
                </h2>
              </div>

              <button
                onClick={handleQuickLog}
                disabled={loggedToday}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                  loggedToday
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/20'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{loggedToday ? 'Trip Logged Today!' : 'Mark Trip Completed'}</span>
              </button>
            </div>

            {/* Interactive Map Visualizer */}
            <InteractiveMap route={todayRoute} height="h-[360px]" />

            {/* Route Highlight Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-medium uppercase block">Total Duration</span>
                <span className="text-sm font-bold text-white mt-0.5 block">{todayRoute.totalDurationMinutes} mins</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-medium uppercase block">Estimated Cost</span>
                <span className="text-sm font-bold text-emerald-400 mt-0.5 block">₹{todayRoute.totalCost}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-medium uppercase block">Total Distance</span>
                <span className="text-sm font-bold text-slate-200 mt-0.5 block">{todayRoute.totalDistanceKm} km</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 font-medium uppercase block">CO₂ Saved</span>
                <span className="text-sm font-bold text-teal-400 mt-0.5 block">-{todayRoute.co2SavingsPercent}%</span>
              </div>
            </div>

            {/* AI Reasoning Box */}
            <div className="bg-slate-950/80 rounded-xl p-4 border border-slate-800/80 flex items-start space-x-3 text-xs text-slate-300">
              <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-emerald-400 block mb-0.5">AI Optimization Insight</span>
                <p className="leading-relaxed">{todayRoute.aiReasoning}</p>
              </div>
            </div>
          </div>

          {/* Recent Trips Quick Log */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Recent Commute History</span>
              </h3>
              <button 
                onClick={onOpenPlanner}
                className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-medium"
              >
                <span>View Full Analytics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {recentHistory.slice(0, 3).map((item) => (
                <div 
                  key={item.id}
                  className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      {item.date.split('-')[2]}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.routeTitle}</h4>
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5">
                        <span>{item.durationMinutes} mins</span>
                        <span>•</span>
                        <span>₹{item.cost}</span>
                        <span>•</span>
                        <span className="text-emerald-400">-{item.co2SavedKg}kg CO₂</span>
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Completed
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (1 Col): Live Traffic Alerts, Weather, Quick Options */}
        <div className="space-y-6">
          
          {/* Live Weather Widget */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-2xl p-5 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Commute Weather</span>
              <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                Live
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-3xl font-extrabold text-white">{weather.tempCelsius}°C</div>
                <div className="text-xs font-medium text-slate-300 mt-0.5">{weather.condition}</div>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20">
                <Sun className="w-7 h-7" />
              </div>
            </div>

            <p className="text-xs text-slate-400 mt-3 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
              {weather.impactMessage}
            </p>
          </div>

          {/* Real-time Traffic Indicator & Alerts */}
          <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Traffic & Service Status</span>
              </h3>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <div className="space-y-3">
              {trafficAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-xl border text-xs space-y-1 ${
                    alert.severity === 'HEAVY'
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                      : alert.severity === 'MODERATE'
                      ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-200'
                      : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="truncate">{alert.location}</span>
                    <span className="text-[10px] font-mono opacity-80">{alert.updatedAt}</span>
                  </div>
                  <p className="opacity-90 text-[11px] leading-snug">{alert.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Hub Navigation Cards */}
          <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-white">Quick Commute Launch</h3>

            <button
              onClick={onOpenSaved}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-left transition-all flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Bookmark className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Saved Routes</span>
                  <span className="text-[10px] text-slate-400 block">Launch favorite preset routes</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </button>

            <button
              onClick={onOpenCarpools}
              className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-left transition-all flex items-center justify-between group"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Coworker Carpooling</span>
                  <span className="text-[10px] text-slate-400 block">3 verified matches near you</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
