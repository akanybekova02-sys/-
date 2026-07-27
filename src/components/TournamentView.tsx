import React from 'react';
import { Trophy, Play, CheckCircle2, Award, ChevronRight, RotateCcw } from 'lucide-react';
import { Country, TournamentRound } from '../types';

interface TournamentViewProps {
  currentRoundIndex: number;
  rounds: TournamentRound[];
  onStartRoundRace: () => void;
  onResetTournament: () => void;
  winnerCountry: Country | null;
}

export const TournamentView: React.FC<TournamentViewProps> = ({
  currentRoundIndex,
  rounds,
  onStartRoundRace,
  onResetTournament,
  winnerCountry
}) => {
  return (
    <div className="p-6 max-w-5xl mx-auto text-white select-none">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
        {/* Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-xl">
              <Trophy className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white tracking-wider">
                100 COUNTRIES MARBLE WORLD CUP
              </h2>
              <p className="text-xs text-slate-400">
                Elimination Bracket: 100 → 50 → 20 → 5 → 👑 WORLD CHAMPION!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onResetTournament}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-2 border border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Cup</span>
            </button>

            {!winnerCountry && (
              <button
                onClick={onStartRoundRace}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-purple-500/20"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Simulate {rounds[currentRoundIndex]?.name || 'Round'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Champion Showcase Banner */}
        {winnerCountry && (
          <div className="bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-indigo-500/20 border-2 border-amber-400 p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-3">
            <div className="p-3 bg-amber-400/20 rounded-full">
              <Award className="w-12 h-12 text-amber-400" />
            </div>
            <img
              src={winnerCountry.flagUrl}
              alt={winnerCountry.name}
              className="w-20 h-14 object-cover rounded shadow-2xl border-2 border-amber-400"
            />
            <h3 className="text-2xl font-black text-amber-300 uppercase tracking-widest">
              👑 {winnerCountry.name} IS THE WORLD CHAMPION!
            </h3>
            <p className="text-xs text-slate-300 max-w-md">
              Congratulations! {winnerCountry.name} defeated all 99 other countries through 4 grueling physics race stages to claim the Marble Trophy!
            </p>
          </div>
        )}

        {/* Round Progress Stepper */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {rounds.map((round, idx) => {
            const isCurrent = idx === currentRoundIndex && !winnerCountry;
            const isCompleted = idx < currentRoundIndex || winnerCountry;

            return (
              <div
                key={round.roundNumber}
                className={`p-4 rounded-xl border flex flex-col gap-3 transition-all ${
                  isCurrent
                    ? 'bg-purple-950/40 border-purple-500 ring-2 ring-purple-500/50 shadow-xl'
                    : isCompleted
                    ? 'bg-slate-950/80 border-slate-800'
                    : 'bg-slate-950/30 border-slate-900 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400 uppercase">
                    STAGE {round.roundNumber}
                  </span>
                  {isCompleted && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                </div>

                <div className="font-extrabold text-sm text-white">
                  {round.name}
                </div>

                <div className="text-xs text-amber-400 font-semibold">
                  {round.competingCountries.length} Marbles → Top {round.qualifiedCount} Qualify
                </div>

                {/* Country List Preview */}
                <div className="mt-2 flex flex-wrap gap-1 max-h-36 overflow-y-auto p-1 bg-slate-900 rounded-lg">
                  {round.competingCountries.slice(0, 15).map((c) => (
                    <img
                      key={c.code}
                      src={c.flagUrl}
                      alt={c.name}
                      title={c.name}
                      className="w-5 h-3.5 object-cover rounded shadow-sm"
                    />
                  ))}
                  {round.competingCountries.length > 15 && (
                    <span className="text-[10px] text-slate-500 font-bold px-1">
                      +{round.competingCountries.length - 15} more
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
