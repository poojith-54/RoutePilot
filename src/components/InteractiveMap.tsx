import React, { useState } from 'react';
import { RouteOption, RouteSegment, TransportMode } from '../types';
import { 
  Footprints, 
  TrainFront, 
  Bus, 
  Car, 
  Zap, 
  Navigation, 
  Clock, 
  IndianRupee, 
  Leaf, 
  MapPin, 
  ShieldCheck, 
  Info,
  ChevronRight,
  Maximize2
} from 'lucide-react';

interface InteractiveMapProps {
  route: RouteOption;
  selectedSegmentId?: string;
  onSelectSegment?: (segmentId: string) => void;
  height?: string;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  route,
  selectedSegmentId,
  onSelectSegment,
  height = 'h-[440px]',
}) => {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getModeIcon = (mode: TransportMode) => {
    switch (mode) {
      case 'metro':
        return TrainFront;
      case 'bus':
        return Bus;
      case 'shuttle':
        return Zap;
      case 'carpool':
      case 'rideshare':
        return Car;
      case 'scooter':
        return Zap;
      case 'walking':
      default:
        return Footprints;
    }
  };

  const getModeBg = (mode: TransportMode) => {
    switch (mode) {
      case 'metro':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'bus':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'shuttle':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'carpool':
      case 'rideshare':
        return 'bg-pink-500/20 text-pink-400 border-pink-500/30';
      case 'scooter':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'walking':
      default:
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    }
  };

  const activeSegment = route.segments[activeStepIndex] || route.segments[0];

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl flex flex-col">
      {/* Map Header Bar */}
      <div className="px-5 py-3.5 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Navigation className="w-4 h-4 transform -rotate-45" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <span>{route.title}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-800 text-slate-300 border border-slate-700">
                {route.segments.length} Transit Steps
              </span>
            </h3>
            <p className="text-xs text-slate-400">{route.summary}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-medium">
          <span className="flex items-center gap-1 text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            {route.totalDurationMinutes} mins
          </span>
          <span className="flex items-center gap-1 text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700">
            <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
            ₹{route.totalCost}
          </span>
          <span className="flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
            <Leaf className="w-3.5 h-3.5" />
            -{route.co2SavingsPercent}% CO₂
          </span>
        </div>
      </div>

      {/* Main Canvas / Vector Route Display */}
      <div className={`relative ${height} bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-6 flex flex-col justify-between overflow-hidden`}>
        
        {/* Decorative Grid Lines to imitate GIS mapping layer */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#10b981 0.75px, transparent 0.75px), radial-gradient(#38bdf8 0.75px, #0f172a 0.75px)`,
            backgroundSize: '30px 30px',
            backgroundPosition: '0 0, 15px 15px'
          }}
        />

        {/* Top Control Overlay */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center space-x-2 bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-300 font-medium">Live Traffic Layer:</span>
            <span className="text-emerald-400 font-semibold">
              {route.trafficLevel === 'LOW' ? 'Optimal Flow' : 'Moderate Congestion'}
            </span>
          </div>

          <div className="text-xs text-slate-400 bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
            <span>Departure:</span>
            <span className="text-cyan-400 font-bold">{route.recommendedDepartureTime}</span>
          </div>
        </div>

        {/* Visual Multi-Modal Node Pipeline Canvas */}
        <div className="relative z-10 my-auto py-8">
          <div className="flex items-center justify-between max-w-3xl mx-auto relative px-8">
            
            {/* Connecting Polyline Bar with Modes */}
            <div className="absolute top-1/2 left-10 right-10 h-2 -translate-y-1/2 bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
              {route.segments.map((seg, idx) => {
                const flexWeight = seg.durationMinutes;
                return (
                  <div
                    key={seg.id}
                    style={{ flex: flexWeight, backgroundColor: seg.color }}
                    className={`h-full transition-all duration-300 cursor-pointer ${
                      activeStepIndex === idx ? 'brightness-125 ring-2 ring-white/50' : 'opacity-80 hover:opacity-100'
                    }`}
                    onClick={() => {
                      setActiveStepIndex(idx);
                      if (onSelectSegment) onSelectSegment(seg.id);
                    }}
                    title={`${seg.title} (${seg.durationMinutes} mins)`}
                  />
                );
              })}
            </div>

            {/* Origin Node */}
            <div className="relative z-20 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 shadow-lg shadow-emerald-500/30">
                <MapPin className="w-5 h-5 fill-emerald-500/30" />
              </div>
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-emerald-400 tracking-wider uppercase block">Origin</span>
                <span className="text-xs font-semibold text-slate-200 max-w-[100px] truncate block">
                  {route.segments[0]?.from || 'Home'}
                </span>
              </div>
            </div>

            {/* Segment Interchange Nodes */}
            {route.segments.map((seg, idx) => {
              const Icon = getModeIcon(seg.mode);
              const isActive = activeStepIndex === idx;
              return (
                <div key={seg.id} className="relative z-20 flex flex-col items-center">
                  <button
                    onClick={() => {
                      setActiveStepIndex(idx);
                      if (onSelectSegment) onSelectSegment(seg.id);
                    }}
                    className={`w-12 h-12 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-300 transform shadow-xl ${
                      isActive
                        ? 'scale-110 border-cyan-400 bg-slate-900 shadow-cyan-500/20 ring-4 ring-cyan-500/20'
                        : 'border-slate-700 bg-slate-900/90 hover:border-slate-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" style={{ color: seg.color }} />
                    <span className="text-[9px] font-bold text-slate-300 mt-0.5">{seg.durationMinutes}m</span>
                  </button>
                  <span className="mt-2 text-[10px] font-medium text-slate-400 capitalize max-w-[90px] truncate text-center">
                    {seg.mode}
                  </span>
                </div>
              );
            })}

            {/* Destination Node */}
            <div className="relative z-20 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/30">
                <MapPin className="w-5 h-5 fill-cyan-500/30" />
              </div>
              <div className="mt-2 text-center">
                <span className="text-[11px] font-bold text-cyan-400 tracking-wider uppercase block">Office</span>
                <span className="text-xs font-semibold text-slate-200 max-w-[100px] truncate block">
                  {route.segments[route.segments.length - 1]?.to || 'Office'}
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Selected Step Info Panel Overlay */}
        <div className="relative z-10 bg-slate-900/90 backdrop-blur rounded-xl p-3.5 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div 
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: `${activeSegment?.color}20`, color: activeSegment?.color }}
            >
              {React.createElement(getModeIcon(activeSegment?.mode || 'walking'), { className: 'w-5 h-5' })}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-white">Step {activeStepIndex + 1}: {activeSegment?.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded font-mono font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  {activeSegment?.distanceKm} km
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{activeSegment?.instructions}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <button
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex(Math.max(0, activeStepIndex - 1))}
              className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700"
            >
              Prev
            </button>
            <span className="text-slate-400 text-xs">
              {activeStepIndex + 1} / {route.segments.length}
            </span>
            <button
              disabled={activeStepIndex === route.segments.length - 1}
              onClick={() => setActiveStepIndex(Math.min(route.segments.length - 1, activeStepIndex + 1))}
              className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
