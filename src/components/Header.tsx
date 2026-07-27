import React from 'react';
import { 
  Play, Pause, RotateCcw, Volume2, VolumeX, FastForward, 
  Trophy, Layers, Sparkles, Dices, Wrench, Search, Star, BarChart3, Shirt, Mic 
} from 'lucide-react';
import { TrackConfig, GameSettings } from '../types';
import { SKIN_CATEGORIES } from '../data/skins';

interface HeaderProps {
  tracks: TrackConfig[];
  currentTrack: TrackConfig;
  onSelectTrack: (track: TrackConfig) => void;
  isSimulating: boolean;
  onToggleSimulate: () => void;
  onResetRace: () => void;
  onNudge: () => void;
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  activeTab: 'race' | 'tournament' | 'builder' | 'betting' | 'stats';
  onChangeTab: (tab: 'race' | 'tournament' | 'builder' | 'betting' | 'stats') => void;
  coins: number;
  onOpenSkinModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  tracks,
  currentTrack,
  onSelectTrack,
  isSimulating,
  onToggleSimulate,
  onResetRace,
  onNudge,
  settings,
  onUpdateSettings,
  activeTab,
  onChangeTab,
  coins,
  onOpenSkinModal
}) => {
  return (
    <header className="bg-slate-950 border-b border-slate-800 text-white select-none sticky top-0 z-30 shadow-2xl">
      {/* Retro Arcade Title Banner - Matching "100 COUNTRIES RILEY MARBLES" style */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 py-2 px-4 border-b border-purple-900/50 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500 p-[2px] shadow-lg shadow-yellow-500/20">
            <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-black text-xs text-yellow-400 tracking-tighter">
              100
            </div>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-wider bg-gradient-to-r from-amber-200 via-pink-400 to-cyan-300 bg-clip-text text-transparent uppercase drop-shadow-[0_2px_10px_rgba(255,215,0,0.3)]">
              100 COUNTRIES MARBLE RACE
            </h1>
            <p className="text-[11px] text-slate-400 font-medium tracking-wide flex items-center gap-1.5">
              <span>Physics Simulation & Tournament</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-400 font-mono text-[10px]">60 FPS ENGINE</span>
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => onChangeTab('race')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'race'
                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Race Simulator</span>
          </button>

          <button
            onClick={() => onChangeTab('tournament')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'tournament'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tournament Cup</span>
          </button>

          <button
            onClick={() => onChangeTab('betting')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'betting'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Dices className="w-3.5 h-3.5" />
            <span>Predictions</span>
          </button>

          <button
            onClick={() => onChangeTab('builder')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'builder'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Track Builder</span>
          </button>

          <button
            onClick={() => onChangeTab('stats')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === 'stats'
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-pink-300" />
            <span>Statistics</span>
          </button>
        </div>

        {/* Skins / Character Selection Button & Coins Counter */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSkinModal}
            className="flex items-center gap-1.5 bg-gradient-to-r from-indigo-600/30 via-purple-600/30 to-amber-500/20 border border-indigo-400/50 hover:border-amber-400 px-3 py-1.5 rounded-xl text-indigo-100 font-bold text-xs shadow-md transition-all hover:scale-105 active:scale-95"
            title="Поменяйте мячи на футболистов, суперкары или животных"
          >
            <Shirt className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Скины / Персонажи</span>
            <span className="sm:hidden">Скины</span>
            <span className="bg-amber-400 text-slate-950 text-[10px] px-1.5 py-0.2 rounded-full font-black uppercase ml-1">
              {SKIN_CATEGORIES.find(c => c.id === settings.skinCategory)?.icon || '🎨'}
            </span>
          </button>

          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl text-amber-300 font-bold text-xs shadow-inner">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400 animate-spin-slow" />
            <span>{coins} Coins</span>
          </div>
        </div>
      </div>

      {/* Primary Simulation Toolbar */}
      {activeTab === 'race' && (
        <div className="px-4 py-2 flex flex-wrap items-center justify-between gap-3 bg-slate-900/60">
          {/* Play / Pause / Reset / Nudge */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleSimulate}
              className={`px-4 py-2 rounded-xl text-xs font-black tracking-wide flex items-center gap-2 transition-all shadow-lg ${
                isSimulating
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
              }`}
            >
              {isSimulating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              <span>{isSimulating ? 'PAUSE' : 'START RACE'}</span>
            </button>

            <button
              onClick={onResetRace}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              title="Reset Race"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={onNudge}
              className="px-3 py-2 rounded-xl bg-purple-900/50 hover:bg-purple-800/80 text-purple-200 border border-purple-700/50 text-xs font-bold flex items-center gap-1.5 transition-colors"
              title="Shake track / Nudge marbles"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
              <span>Nudge!</span>
            </button>

            {/* Speed Multipliers */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-bold px-1 uppercase hidden md:inline">Speed:</span>
              {[0.1, 0.25, 0.5, 1, 2].map((speed) => (
                <button
                  key={speed}
                  onClick={() => onUpdateSettings({ simSpeed: speed })}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    settings.simSpeed === speed
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={speed < 1 ? 'Slow Crawl Motion' : 'Normal / Fast'}
                >
                  {speed === 0.1 ? '0.1x 🐢' : speed === 0.25 ? '0.25x 🐌' : speed === 0.5 ? '0.5x' : `${speed}x`}
                </button>
              ))}
            </div>

            {/* Weather Overlay Control */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-bold px-1 uppercase hidden md:inline">Weather:</span>
              {[
                { id: 'clear', label: '☀️ Clear', title: 'Dry track' },
                { id: 'rain', label: '🌧️ Rain', title: 'Slippery track & hydroplaning' },
                { id: 'snow', label: '❄️ Snow', title: 'Icy slush drag & drift' },
                { id: 'storm', label: '🌩️ Storm', title: 'High slip & strong wind gusts' }
              ].map((w) => (
                <button
                  key={w.id}
                  onClick={() => onUpdateSettings({ weather: w.id as any })}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    settings.weather === w.id
                      ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={w.title}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          {/* Track Selection Dropdown & Zoom Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">Track:</span>
              <select
                value={currentTrack.id}
                onChange={(e) => {
                  const t = tracks.find((tr) => tr.id === e.target.value);
                  if (t) onSelectTrack(t);
                }}
                className="bg-slate-800 border border-slate-700 text-white text-xs rounded-xl px-3 py-1.5 font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {tracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Zoom Close-Up Levels */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-500 font-bold px-1 uppercase hidden md:inline">Zoom:</span>
              {[
                { label: '1x', val: 1.0 },
                { label: '1.8x', val: 1.8 },
                { label: '2.5x 🔍', val: 2.5 },
                { label: '4.0x 🔬', val: 4.0 }
              ].map((z) => (
                <button
                  key={z.val}
                  onClick={() => onUpdateSettings({ zoomLevel: z.val, cameraMode: z.val > 1 ? 'leader' : settings.cameraMode })}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    settings.zoomLevel === z.val
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>

            {/* Camera View Mode */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => onUpdateSettings({ cameraMode: 'group', focusedMarbleId: null })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  settings.cameraMode === 'group' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white'
                }`}
                title="Follow all balls together (Group Pack)"
              >
                All Balls 🌐
              </button>
              <button
                onClick={() => onUpdateSettings({ cameraMode: 'leader' })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  settings.cameraMode === 'leader' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white'
                }`}
                title="Follow lead #1 ball"
              >
                Leader 🥇
              </button>
              <button
                onClick={() => onUpdateSettings({ cameraMode: 'full', zoomLevel: 1.0 })}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  settings.cameraMode === 'full' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'text-slate-400 hover:text-white'
                }`}
                title="Full track overview"
              >
                Overview 🗺️
              </button>
            </div>

            {/* Mute/Sound Toggle */}
            <button
              onClick={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
              className={`p-2 rounded-xl border transition-colors ${
                settings.soundEnabled
                  ? 'bg-slate-800 text-emerald-400 border-slate-700'
                  : 'bg-slate-800 text-slate-500 border-slate-800'
              }`}
              title={settings.soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
            >
              {settings.soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
