import React, { useState } from 'react';
import { 
  Trophy, Medal, Timer, Flag, Flame, BarChart3, 
  RotateCcw, Sparkles, Zap, Award, Globe 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, CartesianGrid, Legend 
} from 'recharts';
import { AllTimeStats, TrackConfig, CountryWinStats, TrackRecord } from '../types';

interface StatisticsViewProps {
  stats: AllTimeStats;
  tracks: TrackConfig[];
  onResetStats?: () => void;
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({
  stats,
  tracks,
  onResetStats
}) => {
  const [selectedTrackFilter, setSelectedTrackFilter] = useState<string>('all');

  // Convert country stats record into sorted array
  const countryList: CountryWinStats[] = (Object.values(stats.countryStats || {}) as CountryWinStats[]).sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    return b.podiums - a.podiums;
  });

  const trackRecordsList: TrackRecord[] = Object.values(stats.trackRecords || {}) as TrackRecord[];

  // Top 10 countries for Recharts chart
  const top10Countries = countryList.slice(0, 10).map((c) => ({
    name: c.countryName.split(' ')[0], // short name
    fullName: c.countryName,
    wins: c.wins,
    podiums: c.podiums,
    color: c.color || '#3b82f6',
    flag: c.flagUrl
  }));

  // Track records data for Recharts chart
  const trackRecordsData = trackRecordsList.map((tr) => ({
    name: tr.trackName.length > 15 ? tr.trackName.slice(0, 13) + '...' : tr.trackName,
    fullName: tr.trackName,
    time: tr.fastestTime,
    country: tr.countryName,
    flag: tr.flagUrl
  }));

  // Find overall fastest lap time
  const overallRecord: TrackRecord | undefined = trackRecordsList.reduce((fastest: TrackRecord | undefined, current: TrackRecord) => {
    if (!fastest || current.fastestTime < fastest.fastestTime) return current;
    return fastest;
  }, trackRecordsList[0]);

  // Overall lead country
  const leadCountry = countryList[0];

  // Pie chart data for podiums distribution top 5
  const pieData = countryList.slice(0, 5).map((c) => ({
    name: c.countryName.split(' ')[0],
    value: c.wins,
    color: c.color
  }));

  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-8 pb-12 animate-fade-in select-none">
      {/* Top Banner Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-3xl border border-indigo-500/20 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-indigo-600 p-0.5 shadow-lg shadow-indigo-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-amber-400">
              <BarChart3 className="w-7 h-7" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-white via-indigo-200 to-amber-300 bg-clip-text text-transparent uppercase tracking-wider">
              Race Statistics & Records
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Historical performance metrics, track speed benchmarks, and country win ratios
            </p>
          </div>
        </div>

        {onResetStats && (
          <button
            onClick={onResetStats}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold flex items-center gap-2 transition-all shadow-md"
          >
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span>Reset Stats Data</span>
          </button>
        )}
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Races */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between relative overflow-hidden group hover:border-indigo-500/40 transition-all">
          <div className="flex flex-col gap-1 z-10">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Races Run</span>
            <span className="text-3xl font-black text-white">{stats.totalRaces}</span>
            <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{stats.totalMarblesFinished} Marbles Finished</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center z-10">
            <Trophy className="w-6 h-6" />
          </div>
        </div>

        {/* Lead Country */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex flex-col gap-1 z-10">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">All-Time Champion</span>
            <div className="flex items-center gap-2">
              {leadCountry && (
                <img
                  src={leadCountry.flagUrl}
                  alt={leadCountry.countryName}
                  className="w-6 h-4 object-cover rounded shadow-sm border border-slate-700"
                />
              )}
              <span className="text-xl font-extrabold text-white truncate max-w-[140px]">
                {leadCountry?.countryName || 'N/A'}
              </span>
            </div>
            <span className="text-[11px] text-amber-400 font-bold">
              {leadCountry?.wins || 0} Wins ({leadCountry?.podiums || 0} Podiums)
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center z-10">
            <Medal className="w-6 h-6" />
          </div>
        </div>

        {/* Fastest Lap Record */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between relative overflow-hidden group hover:border-cyan-500/40 transition-all">
          <div className="flex flex-col gap-1 z-10">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Fastest Record</span>
            <span className="text-3xl font-black text-cyan-300 font-mono">
              {overallRecord ? `${overallRecord.fastestTime.toFixed(2)}s` : 'N/A'}
            </span>
            <span className="text-[11px] text-slate-400 truncate max-w-[150px]">
              {overallRecord ? `${overallRecord.countryName} @ ${overallRecord.trackName}` : 'No records yet'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center z-10">
            <Timer className="w-6 h-6" />
          </div>
        </div>

        {/* Active Tracks Count */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between relative overflow-hidden group hover:border-purple-500/40 transition-all">
          <div className="flex flex-col gap-1 z-10">
            <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Track Circuits</span>
            <span className="text-3xl font-black text-purple-300">{tracks.length} Tracks</span>
            <span className="text-[11px] text-purple-400 font-semibold">
              {Object.keys(stats.trackRecords).length} Track Records Set
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center z-10">
            <Flag className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Visual Charts Grid (Recharts) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Fastest Track Completion Times */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Fastest Lap Time per Track (Seconds)</h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">(Lower is Faster)</span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trackRecordsData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={11} 
                  tickLine={false} 
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} unit="s" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any, name: any, item: any) => [`${value}s (${item.payload.country})`, 'Record Time']}
                  labelFormatter={(label) => `Track: ${label}`}
                />
                <Bar dataKey="time" radius={[8, 8, 0, 0]}>
                  {trackRecordsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#38bdf8', '#818cf8', '#c084fc', '#f472b6', '#34d399'][index % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Top Wins by Country */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Most Wins by Country (Gold Medals)</h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">Top 10 Nations</span>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={top10Countries} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} width={80} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value: any, name: any, item: any) => [`${value} Gold Wins (${item.payload.podiums} Podiums)`, 'Victories']}
                  labelFormatter={(label, items) => items[0]?.payload?.fullName || label}
                />
                <Bar dataKey="wins" radius={[0, 8, 8, 0]}>
                  {top10Countries.map((entry, index) => (
                    <Cell key={`cell-win-${index}`} fill={entry.color || '#f59e0b'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Track Records Table (2 cols on large screen) */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Timer className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-white">Track Record Holders</h3>
            </div>
            <span className="text-xs text-slate-400">{Object.keys(stats.trackRecords).length} Track Circuits</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-3">Track Circuit</th>
                  <th className="py-3 px-3">Fastest Lap Time</th>
                  <th className="py-3 px-3">Record Holder Country</th>
                  <th className="py-3 px-3 text-right">Date Achieved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {trackRecordsList.map((tr) => (
                  <tr key={tr.trackId} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-3 font-bold text-slate-200">
                      {tr.trackName}
                    </td>
                    <td className="py-3 px-3 font-mono font-bold text-cyan-300">
                      {tr.fastestTime.toFixed(2)}s
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={tr.flagUrl}
                          alt={tr.countryName}
                          className="w-5 h-3.5 object-cover rounded shadow-sm border border-slate-700"
                        />
                        <span className="text-slate-200 font-semibold">{tr.countryName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right text-slate-400 font-mono text-[11px]">
                      {tr.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Nations Ranking */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Country Leaderboard</h3>
            </div>
            <span className="text-xs text-slate-400">Wins & Podiums</span>
          </div>

          <div className="flex flex-col gap-2 max-h-[380px] overflow-y-auto pr-1">
            {countryList.map((c, idx) => (
              <div
                key={c.countryCode}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-5 text-center text-xs font-black ${
                    idx === 0 ? 'text-amber-400' : idx === 1 ? 'text-slate-300' : idx === 2 ? 'text-amber-600' : 'text-slate-500'
                  }`}>
                    #{idx + 1}
                  </span>
                  <img
                    src={c.flagUrl}
                    alt={c.countryName}
                    className="w-6 h-4 object-cover rounded shadow-sm border border-slate-700"
                  />
                  <span className="text-xs font-bold text-slate-200 truncate max-w-[110px]">
                    {c.countryName}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-black text-xs">
                    {c.wins} 🥇
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[11px] font-semibold">
                    {c.podiums} 🏆
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Race History Timeline */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-400" />
            <h3 className="text-lg font-bold text-white">Recent Race History Log</h3>
          </div>
          <span className="text-xs text-slate-400">{stats.recentRaces.length} Recorded Matches</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.recentRaces.map((race) => (
            <div
              key={race.id}
              className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col gap-3 relative hover:border-amber-500/30 transition-all"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <span className="text-xs font-bold text-slate-300 truncate max-w-[130px]">
                  {race.trackName}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {race.timestamp}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={race.winnerFlag}
                  alt={race.winnerName}
                  className="w-10 h-7 object-cover rounded shadow border border-slate-700"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-black text-amber-300 flex items-center gap-1">
                    🥇 {race.winnerName}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-cyan-400">
                    {race.winnerTime.toFixed(2)}s
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
