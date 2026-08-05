import React, { useState } from 'react';
import { CommuteInput, TransportMode, UserProfile } from '../types';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  IndianRupee, 
  Sliders, 
  TrainFront, 
  Bus, 
  Car, 
  Zap, 
  Footprints, 
  Sparkles, 
  Check, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface CommutePlannerFormProps {
  user: UserProfile;
  onSubmitPlan: (input: CommuteInput) => void;
  isLoading: boolean;
}

export const CommutePlannerForm: React.FC<CommutePlannerFormProps> = ({
  user,
  onSubmitPlan,
  isLoading,
}) => {
  const [source, setSource] = useState(user.homeAddress || 'Greenwood Heights, Metro Station Area');
  const [destination, setDestination] = useState(user.officeAddress || 'Cyber Tech Park, Building 4');
  const [officeArrivalTime, setOfficeArrivalTime] = useState(user.defaultOfficeHours.start || '09:00');
  const [officeDepartureTime, setOfficeDepartureTime] = useState(user.defaultOfficeHours.end || '17:30');
  const [dailyBudgetMax, setDailyBudgetMax] = useState<number>(user.defaultBudget || 150);
  const [priority, setPriority] = useState<'speed' | 'cost' | 'sustainability' | 'balanced'>('balanced');
  const [allowCarpool, setAllowCarpool] = useState(true);

  const [selectedModes, setSelectedModes] = useState<TransportMode[]>([
    'metro',
    'shuttle',
    'bus',
    'carpool',
    'walking',
  ]);

  const allModes: { id: TransportMode; label: string; icon: any }[] = [
    { id: 'metro', label: 'Metro Train', icon: TrainFront },
    { id: 'shuttle', label: 'Tech Shuttle', icon: Zap },
    { id: 'bus', label: 'City Bus', icon: Bus },
    { id: 'carpool', label: 'Coworker Carpool', icon: Car },
    { id: 'rideshare', label: 'Ride Hailing', icon: Car },
    { id: 'scooter', label: 'E-Scooter', icon: Zap },
    { id: 'walking', label: 'Walking', icon: Footprints },
  ];

  const toggleMode = (mode: TransportMode) => {
    if (selectedModes.includes(mode)) {
      if (selectedModes.length > 1) {
        setSelectedModes(selectedModes.filter((m) => m !== mode));
      }
    } else {
      setSelectedModes([...selectedModes, mode]);
    }
  };

  const handleQuickPreset = (preset: 'home_office' | 'suburb_downtown' | 'tech_park') => {
    if (preset === 'home_office') {
      setSource(user.homeAddress);
      setDestination(user.officeAddress);
    } else if (preset === 'suburb_downtown') {
      setSource('Westside Suburban Terminal');
      setDestination('Financial District Tower A');
    } else if (preset === 'tech_park') {
      setSource('North Hills Residential Sector 9');
      setDestination('Cyber Tech Park, Gate 2');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitPlan({
      source,
      destination,
      officeArrivalTime,
      officeDepartureTime,
      preferredModes: selectedModes,
      dailyBudgetMax,
      priority,
      allowCarpool,
    });
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 md:p-8 shadow-xl space-y-6 max-w-4xl mx-auto">
      
      {/* Form Header */}
      <div className="border-b border-slate-800 pb-5">
        <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>AI Multi-Modal Route Optimizer</span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Plan Your Daily Office Commute
        </h2>
        <p className="text-sm text-slate-300 mt-1">
          Enter your commuting details to generate intelligent multi-modal route combinations (Metro + Bus, Shuttle + Walking, Carpools) optimized for travel time, expense, and carbon reduction.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Quick Location Presets */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-semibold">Quick Presets:</span>
          <button
            type="button"
            onClick={() => handleQuickPreset('home_office')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            🏡 Home ➔ 🏢 Office
          </button>
          <button
            type="button"
            onClick={() => handleQuickPreset('suburb_downtown')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            Suburbs ➔ Financial Hub
          </button>
          <button
            type="button"
            onClick={() => handleQuickPreset('tech_park')}
            className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            North Hills ➔ Tech Park
          </button>
        </div>

        {/* Source & Destination Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Source Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Starting Location / Home</span>
            </label>
            <input
              type="text"
              required
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="e.g. Greenwood Heights, Metro Station Area"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          {/* Destination Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Office Destination</span>
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Cyber Tech Park, Building 4"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            />
          </div>

        </div>

        {/* Office Timings & Daily Budget */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Arrival Time at Office</span>
            </label>
            <input
              type="time"
              value={officeArrivalTime}
              onChange={(e) => setOfficeArrivalTime(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Evening Departure Time</span>
            </label>
            <input
              type="time"
              value={officeDepartureTime}
              onChange={(e) => setOfficeDepartureTime(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <IndianRupee className="w-4 h-4 text-emerald-400" />
                <span>Max Daily Budget</span>
              </span>
              <span className="text-emerald-400 font-bold">₹{dailyBudgetMax}</span>
            </label>
            <input
              type="range"
              min="20"
              max="500"
              step="10"
              value={dailyBudgetMax}
              onChange={(e) => setDailyBudgetMax(Number(e.target.value))}
              className="w-full accent-emerald-500 bg-slate-950 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>₹20 (Public transit)</span>
              <span>₹250</span>
              <span>₹500 (Taxi/Cab)</span>
            </div>
          </div>

        </div>

        {/* Transport Modes Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300 block">
            Preferred Multi-Modal Transport Options (Select 1 or more):
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {allModes.map((item) => {
              const Icon = item.icon;
              const isSelected = selectedModes.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleMode(item.id)}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                    isSelected
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 shadow-md shadow-emerald-500/10'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Priority & Carpool Preference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          
          {/* Priority */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>Optimization Priority</span>
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="balanced">✨ Balanced (Speed + Cost + Comfort)</option>
              <option value="speed">⚡ Fastest Route (Minimum Transit Time)</option>
              <option value="cost">💰 Lowest Cost (Maximum Budget Savings)</option>
              <option value="sustainability">🌱 Eco-Friendly (Minimal Carbon Footprint)</option>
            </select>
          </div>

          {/* Carpool Toggle */}
          <div className="flex items-center justify-between p-3.5 bg-slate-950 rounded-xl border border-slate-800">
            <div>
              <span className="text-xs font-bold text-white block">Verified Coworker Carpooling</span>
              <span className="text-[11px] text-slate-400 block">Include rides with verified office colleagues</span>
            </div>
            <button
              type="button"
              onClick={() => setAllowCarpool(!allowCarpool)}
              className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                allowCarpool ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-slate-950 transition-transform ${
                  allowCarpool ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 font-extrabold text-base tracking-wide shadow-xl shadow-emerald-500/20 hover:from-emerald-400 hover:to-cyan-400 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
              <span>Computing Multi-Modal Routes with Gemini AI...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Optimize Smart Commute Options</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>

      </form>

    </div>
  );
};
