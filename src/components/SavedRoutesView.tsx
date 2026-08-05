import React, { useState } from 'react';
import { SavedRoute, RouteOption } from '../types';
import { 
  Bookmark, 
  Clock, 
  IndianRupee, 
  Leaf, 
  Trash2, 
  Bell, 
  Navigation, 
  CheckCircle2, 
  MapPin, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { InteractiveMap } from './InteractiveMap';

interface SavedRoutesViewProps {
  savedRoutes: SavedRoute[];
  onDeleteSavedRoute: (id: string) => void;
  onSelectRoute: (route: RouteOption) => void;
}

export const SavedRoutesView: React.FC<SavedRoutesViewProps> = ({
  savedRoutes,
  onDeleteSavedRoute,
  onSelectRoute,
}) => {
  const [selectedPreviewId, setSelectedPreviewId] = useState<string | null>(savedRoutes[0]?.id || null);

  const selectedSaved = savedRoutes.find((r) => r.id === selectedPreviewId) || savedRoutes[0];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl">
        <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
          <Bookmark className="w-4 h-4 text-emerald-400" />
          <span>Preset Favorites & Saved Commutes</span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Saved Multi-Modal Commute Routes ({savedRoutes.length})
        </h2>
        <p className="text-sm text-slate-300 mt-1 max-w-2xl">
          Quickly launch your verified commute favorites or enable proactive traffic alerts for your daily morning departure.
        </p>
      </div>

      {savedRoutes.length === 0 ? (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-12 text-center space-y-4">
          <Bookmark className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Saved Routes Yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Use the Commute Planner to generate multi-modal travel options, then click "Save Route" to pin your favorite routes here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Saved Routes List Column */}
          <div className="space-y-3">
            {savedRoutes.map((saved) => {
              const isSelected = saved.id === selectedSaved?.id;
              return (
                <div
                  key={saved.id}
                  onClick={() => setSelectedPreviewId(saved.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? 'bg-slate-850 border-emerald-500/50 ring-1 ring-emerald-500/30'
                      : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                        Saved {saved.createdAt}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-0.5">{saved.title}</h3>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSavedRoute(saved.id);
                      }}
                      className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800 transition-colors"
                      title="Delete saved route"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-slate-300">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      {saved.routeOption.totalDurationMinutes} mins
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      ₹{saved.routeOption.totalCost}
                    </span>
                  </div>

                  {saved.notes && (
                    <p className="text-[11px] text-slate-400 bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                      "{saved.notes}"
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Map Preview & Details Column */}
          {selectedSaved && (
            <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedSaved.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedSaved.source} ➔ {selectedSaved.destination}
                  </p>
                </div>

                <button
                  onClick={() => onSelectRoute(selectedSaved.routeOption)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-bold text-xs shadow-md shadow-emerald-500/20 flex items-center space-x-1.5"
                >
                  <Navigation className="w-4 h-4 transform -rotate-45" />
                  <span>Use as Today's Route</span>
                </button>
              </div>

              {/* Map Renderer */}
              <InteractiveMap route={selectedSaved.routeOption} height="h-[360px]" />

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2 text-slate-300">
                  <Bell className="w-4 h-4 text-emerald-400" />
                  <span>Proactive Traffic Alert Notification:</span>
                  <span className="text-emerald-400 font-bold">Enabled (07:45 AM)</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">100% On-Time Record</span>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
