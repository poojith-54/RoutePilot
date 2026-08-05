import React, { useState } from 'react';
import { CarpoolMatch } from '../types';
import { 
  Users, 
  Car, 
  MapPin, 
  Clock, 
  IndianRupee, 
  Leaf, 
  ShieldCheck, 
  Star, 
  Send, 
  CheckCircle2,
  Sparkles,
  Filter,
  Search
} from 'lucide-react';

interface CarpoolMatcherProps {
  carpools: CarpoolMatch[];
  onRequestCarpool: (carpoolId: string, note: string) => void;
}

export const CarpoolMatcher: React.FC<CarpoolMatcherProps> = ({
  carpools,
  onRequestCarpool,
}) => {
  const [selectedCarpool, setSelectedCarpool] = useState<CarpoolMatch | null>(null);
  const [note, setNote] = useState('');
  const [requestedIds, setRequestedIds] = useState<Record<string, boolean>>({});
  const [departmentFilter, setDepartmentFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCarpools = carpools.filter((cp) => {
    const matchesDept = departmentFilter === 'ALL' || cp.department === departmentFilter;
    const matchesQuery = 
      cp.colleagueName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cp.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cp.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesQuery;
  });

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCarpool) {
      onRequestCarpool(selectedCarpool.id, note);
      setRequestedIds((prev) => ({ ...prev, [selectedCarpool.id]: true }));
      setSelectedCarpool(null);
      setNote('');
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Office Peer Ride Sharing</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Verified Coworker Carpool Matching
            </h2>
            <p className="text-sm text-slate-300 mt-1 max-w-2xl">
              Connect with colleagues working at your company who commute along similar routes and office timings. Save money, reduce traffic congestion, and cut CO₂ emissions.
            </p>
          </div>

          <div className="flex items-center space-x-3 bg-slate-950 px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="text-white block">Verified Employees Only</span>
              <span className="text-slate-400 font-normal">Internal TechCorp Directory</span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 border-t border-slate-800">
          
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by colleague name, role, or neighborhood..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center space-x-2 text-xs w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">All Departments</option>
              <option value="Design System Team">Design Team</option>
              <option value="Platform Architecture">Platform Architecture</option>
              <option value="AI Research Lab">AI Research Lab</option>
            </select>
          </div>

        </div>
      </div>

      {/* Carpool Matches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCarpools.map((cp) => {
          const isRequested = requestedIds[cp.id];

          return (
            <div
              key={cp.id}
              className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-xl hover:border-slate-700 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* User Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={cp.avatar}
                      alt={cp.colleagueName}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/30"
                    />
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h3 className="text-sm font-bold text-white">{cp.colleagueName}</h3>
                        {cp.verifiedEmployee && (
                          <ShieldCheck className="w-4 h-4 text-emerald-400" title="Verified Employee" />
                        )}
                      </div>
                      <span className="text-xs text-slate-300 block">{cp.role}</span>
                      <span className="text-[10px] text-emerald-400 font-medium block">{cp.department}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      {cp.matchPercentage}% Match
                    </span>
                    <div className="flex items-center justify-end space-x-1 text-xs text-amber-400 mt-1">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold">{cp.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Route & Timings Info */}
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Origin:
                    </span>
                    <span className="font-semibold text-white max-w-[200px] truncate">{cp.origin}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> Office Hours:
                    </span>
                    <span className="font-semibold text-white">{cp.officeHours}</span>
                  </div>

                  <div className="flex items-center justify-between text-slate-300">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Car className="w-3.5 h-3.5 text-pink-400" /> Detour Time:
                    </span>
                    <span className="font-semibold text-emerald-400">+{cp.detourMinutes} mins detour</span>
                  </div>
                </div>

                {/* Metrics Pill */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <span className="text-[9px] text-slate-400 font-medium uppercase block">Trip Split</span>
                    <span className="font-bold text-emerald-400">₹{cp.pricePerTrip}</span>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <span className="text-[9px] text-slate-400 font-medium uppercase block">CO₂ Saved</span>
                    <span className="font-bold text-teal-400">-{cp.co2SavedPerTripKg}kg</span>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">
                    <span className="text-[9px] text-slate-400 font-medium uppercase block">Seats</span>
                    <span className="font-bold text-white">{cp.seatsAvailable} Left</span>
                  </div>
                </div>

              </div>

              {/* Action Button */}
              <button
                disabled={isRequested || cp.seatsAvailable === 0}
                onClick={() => setSelectedCarpool(cp)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  isRequested
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : cp.seatsAvailable === 0
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-md shadow-emerald-500/20'
                }`}
              >
                {isRequested ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Request Sent</span>
                  </>
                ) : (
                  <>
                    <Car className="w-4 h-4" />
                    <span>Request Carpool Seat</span>
                  </>
                )}
              </button>

            </div>
          );
        })}
      </div>

      {/* Request Carpool Modal */}
      {selectedCarpool && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            
            <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
              <img
                src={selectedCarpool.avatar}
                alt={selectedCarpool.colleagueName}
                className="w-10 h-10 rounded-xl object-cover ring-2 ring-emerald-500/30"
              />
              <div>
                <h3 className="text-base font-bold text-white">
                  Request Carpool with {selectedCarpool.colleagueName}
                </h3>
                <span className="text-xs text-emerald-400">{selectedCarpool.role}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300">
              Send a friendly note to {selectedCarpool.colleagueName} regarding pick-up spot, departure time, or luggage.
            </p>

            <form onSubmit={handleSendRequest} className="space-y-4">
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Hi! I live near Greenwood Station and commute to TechCorp Building 4 at 9:00 AM. Would love to join your carpool!"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
              />

              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedCarpool(null)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-md shadow-emerald-500/20 flex items-center justify-center space-x-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Request</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
