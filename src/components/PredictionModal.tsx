import React, { useState } from 'react';
import { Dices, Search, Star, Trophy, CheckCircle } from 'lucide-react';
import { Country } from '../types';

interface PredictionModalProps {
  countries: Country[];
  coins: number;
  selectedCountry: Country | null;
  onSelectCountry: (country: Country) => void;
  betAmount: number;
  onChangeBetAmount: (amount: number) => void;
  onConfirmBet: () => void;
}

export const PredictionModal: React.FC<PredictionModalProps> = ({
  countries,
  coins,
  selectedCountry,
  onSelectCountry,
  betAmount,
  onChangeBetAmount,
  onConfirmBet
}) => {
  const [search, setSearch] = useState('');

  const filtered = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-4xl mx-auto text-white">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl">
              <Dices className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white tracking-wider">
                RACE PREDICTION & BETTING
              </h2>
              <p className="text-xs text-slate-400">
                Predict the winner of the next 100 country marble race to win 5x multiplier rewards!
              </p>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold px-4 py-2 rounded-xl text-sm flex items-center gap-2">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>Balance: {coins} Coins</span>
          </div>
        </div>

        {/* Selected Country Banner */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          {selectedCountry ? (
            <div className="flex items-center gap-3">
              {selectedCountry.flagUrl ? (
                <img
                  src={selectedCountry.flagUrl}
                  alt={selectedCountry.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 object-cover rounded-full shadow border border-slate-700"
                />
              ) : (
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg bg-slate-800 border border-slate-700 font-bold">
                  {selectedCountry.avatarEmoji || '🎯'}
                </div>
              )}
              <div>
                <div className="text-xs text-emerald-400 font-bold uppercase">
                  SELECTED PREDICTION
                </div>
                <div className="text-base font-black text-white">
                  {selectedCountry.name}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs text-slate-400 font-medium">
              Please select a participant below to place your prediction!
            </div>
          )}

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-bold">Bet Amount:</span>
            {[20, 50, 100, 250, 500].map((amt) => (
              <button
                key={amt}
                onClick={() => onChangeBetAmount(amt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  betAmount === amt
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {amt}
              </button>
            ))}

            <button
              disabled={!selectedCountry || coins < betAmount}
              onClick={onConfirmBet}
              className="ml-2 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Lock In Bet ({betAmount} Coins)</span>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search participant to bet on..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-96 overflow-y-auto p-1 scrollbar-thin">
          {filtered.map((c) => {
            const isSelected = selectedCountry?.code === c.code;
            return (
              <button
                key={c.code}
                onClick={() => onSelectCountry(c)}
                className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all text-left ${
                  isSelected
                    ? 'bg-emerald-500/20 border-emerald-400 shadow-md'
                    : 'bg-slate-950 border-slate-800 hover:bg-slate-800/80'
                }`}
              >
                {c.flagUrl ? (
                  <img
                    src={c.flagUrl}
                    alt={c.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 object-cover rounded-full shadow flex-shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-slate-800 border border-slate-700 font-bold flex-shrink-0">
                    {c.avatarEmoji || c.code.slice(0,2).toUpperCase()}
                  </div>
                )}
                <span className="text-xs font-semibold truncate text-slate-200">
                  {c.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
