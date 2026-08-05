import React from 'react';
import { CommuteHistoryItem } from '../types';
import { 
  History, 
  TrendingUp, 
  IndianRupee, 
  Clock, 
  Leaf, 
  Download, 
  Filter, 
  Star,
  CheckCircle2,
  BarChart3,
  PieChart as PieChartIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

interface HistoryAnalyticsProps {
  history: CommuteHistoryItem[];
}

export const HistoryAnalytics: React.FC<HistoryAnalyticsProps> = ({ history }) => {
  // Aggregate stats
  const totalTrips = history.length;
  const totalCost = history.reduce((sum, h) => sum + h.cost, 0);
  const totalCo2SavedKg = history.reduce((sum, h) => sum + h.co2SavedKg, 0);
  const totalDuration = history.reduce((sum, h) => sum + h.durationMinutes, 0);
  const avgDuration = totalTrips ? Math.round(totalDuration / totalTrips) : 0;

  // Chart data for daily commute duration & cost
  const chartData = [...history].reverse().map((item) => ({
    date: item.date.split('-').slice(1).join('/'),
    duration: item.durationMinutes,
    cost: item.cost,
    co2Saved: item.co2SavedKg,
  }));

  // Pie chart data for mode breakdown
  const modeCounts: Record<string, number> = {};
  history.forEach((h) => {
    h.modesUsed.forEach((m) => {
      modeCounts[m] = (modeCounts[m] || 0) + 1;
    });
  });

  const pieData = Object.keys(modeCounts).map((mode) => ({
    name: mode.toUpperCase(),
    value: modeCounts[mode],
  }));

  const COLORS = ['#10B981', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#EF4444'];

  const exportCSV = () => {
    const headers = 'ID,Date,Route Title,Modes,Duration (mins),Cost (₹),CO2 Saved (kg),Rating\n';
    const rows = history
      .map(
        (h) =>
          `"${h.id}","${h.date}","${h.routeTitle}","${h.modesUsed.join(';')}",${h.durationMinutes},${h.cost},${h.co2SavedKg},${h.rating}`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smart_commute_history_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
            <History className="w-4 h-4 text-emerald-400" />
            <span>Commute Logs & Impact Analytics</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Commute Performance & Environmental History
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Track your travel time efficiency, money saved, and cumulative carbon footprint reduction over time.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all flex items-center space-x-2"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Export CSV Report</span>
        </button>
      </div>

      {/* Aggregate Stat Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 font-semibold uppercase block">Total Trips Logged</span>
          <span className="text-2xl font-bold text-white mt-1 block">{totalTrips}</span>
          <span className="text-[10px] text-emerald-400 font-medium mt-0.5 block">100% Multi-Modal</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 font-semibold uppercase block">Avg Commute Time</span>
          <span className="text-2xl font-bold text-cyan-400 mt-1 block">{avgDuration} mins</span>
          <span className="text-[10px] text-slate-400 font-medium mt-0.5 block">Down from 55 min solo driving</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 font-semibold uppercase block">Total Transit Spend</span>
          <span className="text-2xl font-bold text-emerald-400 mt-1 block">₹{totalCost}</span>
          <span className="text-[10px] text-emerald-400 font-medium mt-0.5 block">~₹3,500 saved vs fuel</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
          <span className="text-[10px] text-slate-400 font-semibold uppercase block">Cumulative CO₂ Saved</span>
          <span className="text-2xl font-bold text-teal-400 mt-1 block">{totalCo2SavedKg.toFixed(1)} kg</span>
          <span className="text-[10px] text-teal-400 font-medium mt-0.5 block">Environmental Impact</span>
        </div>
      </div>

      {/* Recharts Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1 (2 cols): Daily Commute Time Trend */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span>Commute Duration & Cost Trend</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">Recent Trips</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorDuration" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                  labelStyle={{ color: '#f8fafc', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="duration" stroke="#10B981" fillOpacity={1} fill="url(#colorDuration)" name="Minutes" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2 (1 col): Mode Distribution Pie Chart */}
        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-cyan-400" />
              <span>Mode Share Distribution</span>
            </h3>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.5rem' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-wrap gap-2 justify-center text-[10px]">
            {pieData.map((pd, idx) => (
              <span key={pd.name} className="flex items-center gap-1 font-semibold text-slate-300">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                {pd.name}: {pd.value}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* History Log Table */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white">Full Trip Log</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Date</th>
                <th className="p-3">Route Title</th>
                <th className="p-3">Modes</th>
                <th className="p-3">Duration</th>
                <th className="p-3">Cost</th>
                <th className="p-3">CO₂ Saved</th>
                <th className="p-3">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-slate-950/60 transition-colors">
                  <td className="p-3 font-mono text-slate-400">{item.date}</td>
                  <td className="p-3 font-bold text-white">{item.routeTitle}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      {item.modesUsed.map((m, idx) => (
                        <span key={`${m}-${idx}`} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-medium capitalize text-slate-300">
                          {m}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-3 font-bold text-cyan-400">{item.durationMinutes} mins</td>
                  <td className="p-3 font-bold text-emerald-400">₹{item.cost}</td>
                  <td className="p-3 text-teal-400 font-semibold">-{item.co2SavedKg} kg</td>
                  <td className="p-3">
                    <div className="flex text-amber-400">
                      {'★'.repeat(item.rating)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
