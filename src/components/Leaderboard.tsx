import React, { useState, useMemo } from 'react';
import { Search, Star, Camera, Trophy, Flame } from 'lucide-react';
import { Marble, TrackConfig, GameSettings } from '../types';

interface LeaderboardProps {
  marbles: Marble[];
  track: TrackConfig;
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onFocusMarble: (marble: Marble) => void;
  raceTime: number;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  marbles,
  track,
  settings,
  onUpdateSettings,
  onFocusMarble,
  raceTime
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate live ranking
  const rankedMarbles = useMemo(() => {
    return [...marbles].sort((a, b) => {
      // Finished marbles come first ordered by finishRank
      if (a.finished && b.finished) {
        return (a.finishRank || 999) - (b.finishRank || 999);
      }
      if (a.finished) return -1;
      if (b.finished) return 1;

      // Eliminated marbles go to bottom
      if (a.eliminated && !b.eliminated) return 1;
      if (!a.eliminated && b.eliminated) return -1;

      // Otherwise order by Y position descending (closest to finish line)
      return b.y - a.y;
    });
  }, [marbles]);

  const filteredMarbles = useMemo(() => {
    if (!searchTerm.trim()) return rankedMarbles;
    const q = searchTerm.toLowerCase();
    return rankedMarbles.filter(
      (m) =>
        m.country.name.toLowerCase().includes(q) ||
        m.country.code.toLowerCase().includes(q)
    );
  }, [rankedMarbles, searchTerm]);

  return (
    <div className="w-60 sm:w-72 lg:w-80 shrink-0 bg-slate-900 border-l border-slate-800 flex flex-col h-full text-white select-none">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-950 flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h2 className="font-extrabold text-sm uppercase tracking-wider text-slate-200">
              LIVE RANKINGS (100)
            </h2>
          </div>
          <div className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
            {raceTime.toFixed(1)}s
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search country (e.g. US, Brazil, Japan)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Marble List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50 scrollbar-thin scrollbar-thumb-slate-800">
        {filteredMarbles.map((m, index) => {
          const liveRank = rankedMarbles.indexOf(m) + 1;
          const isFocused = m.id === settings.focusedMarbleId;
          const isFav = m.country.code === settings.favoriteCountryCode;

          return (
            <div
              key={m.id}
              onClick={() => onFocusMarble(m)}
              className={`p-2.5 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                isFocused
                  ? 'bg-amber-500/15 border-l-2 border-amber-400'
                  : 'hover:bg-slate-800/60'
              }`}
            >
              {/* Rank & Flag */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`w-6 text-center font-black font-mono text-xs ${
                    liveRank === 1
                      ? 'text-amber-400'
                      : liveRank === 2
                      ? 'text-slate-300'
                      : liveRank === 3
                      ? 'text-amber-600'
                      : 'text-slate-500'
                  }`}
                >
                  #{liveRank}
                </span>

                {m.country.flagUrl ? (
                  <img
                    src={m.country.flagUrl}
                    alt={m.country.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 object-cover rounded-full shadow-sm flex-shrink-0"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs bg-slate-800 border border-slate-700 flex-shrink-0 font-bold">
                    {m.country.avatarEmoji || m.country.code.slice(0,2).toUpperCase()}
                  </div>
                )}

                <span className="font-semibold text-slate-200 truncate">
                  {m.country.name}
                </span>
              </div>

              {/* Status & Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {m.finished ? (
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-extrabold text-[10px] border border-emerald-500/30">
                    FINISH ({m.finishTime?.toFixed(1)}s)
                  </span>
                ) : m.eliminated ? (
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 font-extrabold text-[10px] border border-rose-500/30">
                    ELIMINATED
                  </span>
                ) : (
                  <span className="text-[11px] font-mono text-slate-400">
                    {Math.round(((track.height - m.y) / track.height) * 100)}%
                  </span>
                )}

                {/* Favorite Star */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateSettings({
                      favoriteCountryCode: isFav ? null : m.country.code
                    });
                  }}
                  className={`p-1 rounded hover:bg-slate-800 transition-colors ${
                    isFav ? 'text-amber-400' : 'text-slate-600'
                  }`}
                  title={isFav ? 'Unmark favorite' : 'Set as favorite'}
                >
                  <Star className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
