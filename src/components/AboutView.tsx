import React from 'react';
import { 
  Info, 
  Clock, 
  DollarSign, 
  Leaf, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Navigation, 
  Users, 
  Sparkles,
  BarChart2
} from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            <Sparkles className="w-4 h-4" />
            <span>AI Urban Mobility Framework</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Solving Metropolitan Office Traffic Congestion with Multi-Modal Intelligence
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Metropolitan employees spend approximately <span className="text-white font-semibold">1.5–2 hours each way</span> commuting due to severe traffic gridlock. Traditional GPS navigation apps focus solely on single-occupancy driving routes, ignoring high-speed transit interchanges, company electric shuttles, and verified peer carpooling.
          </p>
        </div>
      </div>

      {/* Problem Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase block">Severity Score</span>
          <span className="text-3xl font-extrabold text-amber-400 mt-1 block">5 / 5</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Critical urban productivity sink</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase block">TAM Score</span>
          <span className="text-3xl font-extrabold text-cyan-400 mt-1 block">50 / 50</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">High enterprise commuter volume</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase block">Whitespace Score</span>
          <span className="text-3xl font-extrabold text-emerald-400 mt-1 block">8 / 10</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Multi-modal optimization gap</span>
        </div>

        <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 shadow-md">
          <span className="text-xs font-bold text-slate-400 uppercase block">Weekly Time Lost</span>
          <span className="text-3xl font-extrabold text-rose-400 mt-1 block">15–20 hrs</span>
          <span className="text-[10px] text-slate-400 mt-0.5 block">Per employee without AI planner</span>
        </div>
      </div>

      {/* Solution Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Dynamic Multi-Modal Routing</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Combines high-frequency express metro lines, corporate electric shuttles, feeder bus routes, micro-mobility e-scooters, and walking segments into one seamless itinerary.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Verified Peer Carpooling</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Matches coworkers with verified corporate IDs commuting along similar routes and work hours. Fosters peer collaboration while splitting travel expenses and HOV lane access.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl space-y-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/30">
            <Leaf className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Carbon Footprint Analytics</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Provides precise CO₂ emission reductions (up to 80% per trip) comparing multi-modal options against single-occupancy gasoline car commuting.
          </p>
        </div>

      </div>

      {/* Technical Architecture Summary */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-emerald-400" />
          <span>AI Commute Optimizer Engine Architecture</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-emerald-400 block">1. Parameter Input Processing</span>
            <p className="leading-relaxed">
              Considers departure times, maximum daily budget caps, mode preferences, live congestion bottlenecks, and peer carpool availability.
            </p>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <span className="font-bold text-cyan-400 block">2. Gemini 3.6 Flash Multi-Modal Reasoning</span>
            <p className="leading-relaxed">
              Synthesizes real-time travel time, transfer penalties, fare calculations, and traffic delay probabilities into structured JSON route models.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
