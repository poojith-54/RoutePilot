import React, { useState } from 'react';
import { RouteOption, RouteSegment, TransportMode } from '../types';
import { 
  Sparkles, 
  Clock, 
  IndianRupee, 
  Leaf, 
  Check, 
  Bookmark, 
  Share2, 
  ChevronDown, 
  ChevronUp, 
  TrainFront, 
  Bus, 
  Car, 
  Zap, 
  Footprints, 
  ArrowRight,
  TrendingDown,
  Info,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { InteractiveMap } from './InteractiveMap';

interface RouteRecommendationListProps {
  routes: RouteOption[];
  onSaveRoute: (route: RouteOption) => void;
  onSelectPrimaryRoute: (route: RouteOption) => void;
  savedRouteIds?: string[];
}

export const RouteRecommendationList: React.FC<RouteRecommendationListProps> = ({
  routes,
  onSaveRoute,
  onSelectPrimaryRoute,
  savedRouteIds = [],
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'AI_OPTIMIZED' | 'FASTEST' | 'CHEAPEST' | 'ECO_FRIENDLY'>('ALL');
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>(routes[0]?.id || null);
  const [savedSuccessMap, setSavedSuccessMap] = useState<Record<string, boolean>>({});

  const filteredRoutes = routes.filter((r) => {
    if (activeFilter === 'ALL') return true;
    return r.type === activeFilter;
  });

  const getModeIcon = (mode: TransportMode) => {
    switch (mode) {
      case 'metro':
        return TrainFront;
      case 'bus':
        return Bus;
      case 'shuttle':
      case 'scooter':
        return Zap;
      case 'carpool':
      case 'rideshare':
        return Car;
      case 'walking':
      default:
        return Footprints;
    }
  };

  const handleSave = (route: RouteOption) => {
    onSaveRoute(route);
    setSavedSuccessMap((prev) => ({ ...prev, [route.id]: true }));
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Filter Tabs & Header */}
      <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>AI Multi-Modal Analysis Complete</span>
          </div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Recommended Commute Alternatives ({routes.length} Options)
          </h2>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeFilter === 'ALL'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Options
          </button>
          <button
            onClick={() => setActiveFilter('AI_OPTIMIZED')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeFilter === 'AI_OPTIMIZED'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ✨ AI Top Pick
          </button>
          <button
            onClick={() => setActiveFilter('FASTEST')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeFilter === 'FASTEST'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            ⚡ Fastest
          </button>
          <button
            onClick={() => setActiveFilter('CHEAPEST')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeFilter === 'CHEAPEST'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            💰 Lowest Cost
          </button>
          <button
            onClick={() => setActiveFilter('ECO_FRIENDLY')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
              activeFilter === 'ECO_FRIENDLY'
                ? 'bg-emerald-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            🌱 Most Eco
          </button>
        </div>
      </div>

      {/* Route Cards List */}
      <div className="space-y-5">
        {filteredRoutes.map((route) => {
          const isExpanded = expandedRouteId === route.id;
          const isSaved = savedSuccessMap[route.id] || savedRouteIds.includes(route.id);

          return (
            <div
              key={route.id}
              className={`bg-slate-900 rounded-2xl border transition-all duration-300 shadow-xl overflow-hidden ${
                route.type === 'AI_OPTIMIZED'
                  ? 'border-emerald-500/50 ring-1 ring-emerald-500/30'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              
              {/* Card Header Bar */}
              <div className="p-5 md:p-6 bg-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                
                {/* Title & Badge */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center space-x-2">
                    {route.type === 'AI_OPTIMIZED' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/20">
                        AI Recommended
                      </span>
                    )}
                    {route.type === 'FASTEST' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        Fastest Route
                      </span>
                    )}
                    {route.type === 'CHEAPEST' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Lowest Cost
                      </span>
                    )}
                    {route.type === 'ECO_FRIENDLY' && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/30">
                        Eco Champion
                      </span>
                    )}

                    <span className="text-xs font-mono text-slate-400">
                      Depart at <span className="text-cyan-400 font-bold">{route.recommendedDepartureTime}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>{route.title}</span>
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">{route.summary}</p>
                </div>

                {/* Key Stat Badges */}
                <div className="flex items-center space-x-3 text-sm">
                  <div className="text-center px-3 py-1.5 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 font-medium uppercase block">Time</span>
                    <span className="font-extrabold text-white flex items-center justify-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {route.totalDurationMinutes}m
                    </span>
                  </div>

                  <div className="text-center px-3 py-1.5 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 font-medium uppercase block">Cost</span>
                    <span className="font-extrabold text-emerald-400 flex items-center justify-center gap-0.5">
                      ₹{route.totalCost}
                    </span>
                  </div>

                  <div className="text-center px-3 py-1.5 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 font-medium uppercase block">CO₂ Saved</span>
                    <span className="font-extrabold text-teal-400 flex items-center justify-center gap-0.5">
                      -{route.co2SavingsPercent}%
                    </span>
                  </div>
                </div>

              </div>

              {/* Transit Modes Visual Strip */}
              <div className="px-5 md:px-6 py-3 bg-slate-950/80 border-t border-b border-slate-800/80 flex items-center justify-between text-xs">
                
                <div className="flex items-center space-x-2 overflow-x-auto py-1">
                  <span className="text-slate-400 text-[11px] font-semibold uppercase mr-1">Modes:</span>
                  {route.segments.map((seg, idx) => {
                    const Icon = getModeIcon(seg.mode);
                    return (
                      <React.Fragment key={seg.id}>
                        {idx > 0 && <span className="text-slate-600 font-bold">➔</span>}
                        <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 font-medium whitespace-nowrap">
                          <Icon className="w-3.5 h-3.5" style={{ color: seg.color }} />
                          <span className="capitalize">{seg.mode}</span>
                          <span className="text-slate-400 font-mono text-[10px]">({seg.durationMinutes}m)</span>
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Expand / Collapse Actions */}
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => handleSave(route)}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-all flex items-center space-x-1 ${
                      isSaved
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>

                  <button
                    onClick={() => onSelectPrimaryRoute(route)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold transition-all shadow-sm shadow-emerald-500/20 flex items-center space-x-1"
                  >
                    <span>Use Today</span>
                  </button>

                  <button
                    onClick={() => setExpandedRouteId(isExpanded ? null : route.id)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-800"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

              </div>

              {/* Expanded Details & Interactive Map */}
              {isExpanded && (
                <div className="p-5 md:p-6 bg-slate-900/90 space-y-6">
                  
                  {/* Interactive Map Visualizer */}
                  <InteractiveMap route={route} height="h-[360px]" />

                  {/* Savings Calculator Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <span className="text-xs text-slate-400 font-semibold block">Weekly Time Savings</span>
                      <span className="text-xl font-extrabold text-cyan-400 mt-1 block">
                        {route.weeklyTimeSavedHours} Hours / week
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">Reclaimed for sleep, gym, or family</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <span className="text-xs text-slate-400 font-semibold block">Monthly Cost Savings</span>
                      <span className="text-xl font-extrabold text-emerald-400 mt-1 block">
                        ₹{route.monthlyCostSaved} / month
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">Compared to solo gas driving & parking</span>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                      <span className="text-xs text-slate-400 font-semibold block">Carbon Emission Impact</span>
                      <span className="text-xl font-extrabold text-teal-400 mt-1 block">
                        {route.co2Kg} kg CO₂ / trip
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">-{route.co2SavingsPercent}% carbon output reduction</span>
                    </div>
                  </div>

                  {/* Step-by-Step Instructions */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-white">Step-by-Step Multi-Modal Itinerary</h4>
                    <div className="space-y-2">
                      {route.segments.map((seg, idx) => {
                        const Icon = getModeIcon(seg.mode);
                        return (
                          <div
                            key={seg.id}
                            className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/90 flex items-start space-x-3 text-xs"
                          >
                            <div 
                              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                              style={{ backgroundColor: `${seg.color}20`, color: seg.color }}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between font-bold text-white">
                                <span>Step {idx + 1}: {seg.title}</span>
                                <span className="font-mono text-slate-400 text-[11px]">
                                  {seg.durationMinutes} mins • {seg.distanceKm} km • ₹{seg.cost}
                                </span>
                              </div>
                              <p className="text-slate-300 mt-1">{seg.instructions}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* AI Reasoning */}
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex items-start space-x-3 text-xs text-slate-300">
                    <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-emerald-400 block mb-0.5">Why Gemini Recommended This Route</span>
                      <p className="leading-relaxed">{route.aiReasoning}</p>
                    </div>
                  </div>

                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
};
