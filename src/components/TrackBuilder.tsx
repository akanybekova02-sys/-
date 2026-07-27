import React, { useState } from 'react';
import { Wrench, Play, Trash2, Plus, Zap, Shield, Circle, RefreshCw } from 'lucide-react';
import { TrackConfig, Obstacle, ObstacleType } from '../types';

interface TrackBuilderProps {
  onSaveAndPlay: (customTrack: TrackConfig) => void;
}

export const TrackBuilder: React.FC<TrackBuilderProps> = ({ onSaveAndPlay }) => {
  const [obstacles, setObstacles] = useState<Obstacle[]>([
    { id: 'custom-peg-1', type: 'peg', x: 250, y: 350, radius: 8 },
    { id: 'custom-peg-2', type: 'peg', x: 450, y: 350, radius: 8 },
    { id: 'custom-peg-3', type: 'peg', x: 650, y: 350, radius: 8 },
    { id: 'custom-bump-1', type: 'bumper', x: 450, y: 650, radius: 45, restitution: 2.0 },
    { id: 'custom-spin-1', type: 'spinner', x: 300, y: 1000, radius: 70, rotationSpeed: 0.04 },
    { id: 'custom-boost-1', type: 'booster', x: 450, y: 1400, radius: 28, boostPower: 14 }
  ]);

  const [selectedTool, setSelectedTool] = useState<ObstacleType>('bumper');

  const addObstacleAt = (x: number, y: number) => {
    const id = `custom-${selectedTool}-${Date.now()}`;
    let newObs: Obstacle = {
      id,
      type: selectedTool,
      x,
      y
    };

    if (selectedTool === 'peg') newObs.radius = 8;
    else if (selectedTool === 'bumper') {
      newObs.radius = 40;
      newObs.restitution = 2.0;
    } else if (selectedTool === 'spinner') {
      newObs.radius = 70;
      newObs.rotationSpeed = 0.04;
    } else if (selectedTool === 'booster') {
      newObs.radius = 28;
      newObs.boostPower = 14;
    } else if (selectedTool === 'teleport') {
      newObs.radius = 28;
    }

    setObstacles([...obstacles, newObs]);
  };

  const handleClear = () => {
    setObstacles([]);
  };

  const handlePlay = () => {
    const customTrack: TrackConfig = {
      id: 'custom-track-' + Date.now(),
      name: 'Custom Builder Track',
      description: 'Player-created custom marble track',
      icon: 'Wrench',
      width: 900,
      height: 2200,
      gravity: 0.35,
      friction: 0.992,
      restitution: 0.7,
      startArea: { x: 150, y: 80, width: 600, height: 120 },
      finishLine: { y: 2050, x1: 150, x2: 750 },
      hasWalls: true,
      obstacles
    };

    onSaveAndPlay(customTrack);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto text-white select-none">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase text-white tracking-wider">
                CUSTOM TRACK BUILDER
              </h2>
              <p className="text-xs text-slate-400">
                Click on the track layout canvas below to place custom pegs, bumpers, spinners, and boost pads!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClear}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 text-xs font-bold flex items-center gap-2 border border-slate-700"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Canvas</span>
            </button>

            <button
              onClick={handlePlay}
              className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Test Track (100 Marbles)</span>
            </button>
          </div>
        </div>

        {/* Tools Selector */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-xs text-slate-400 font-bold uppercase">TOOL:</span>

          <button
            onClick={() => setSelectedTool('bumper')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
              selectedTool === 'bumper'
                ? 'bg-rose-500 text-white'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Elastic Bumper</span>
          </button>

          <button
            onClick={() => setSelectedTool('spinner')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
              selectedTool === 'spinner'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Paddle Spinner</span>
          </button>

          <button
            onClick={() => setSelectedTool('booster')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
              selectedTool === 'booster'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Speed Booster</span>
          </button>

          <button
            onClick={() => setSelectedTool('peg')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
              selectedTool === 'peg'
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Circle className="w-3.5 h-3.5" />
            <span>Steel Peg</span>
          </button>
        </div>

        {/* Builder Canvas Area */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) * (900 / rect.width);
            const y = (e.clientY - rect.top) * (1800 / rect.height);
            addObstacleAt(x, y);
          }}
          className="relative w-full h-[500px] bg-slate-950 rounded-xl border border-dashed border-slate-700 cursor-crosshair overflow-hidden shadow-inner flex items-center justify-center"
        >
          {/* Start Line */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-amber-500/20 text-amber-300 text-[10px] font-bold px-4 py-1 rounded border border-amber-500/30 uppercase">
            Start Spawn Box
          </div>

          {/* Finish Line */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-4 py-1 rounded border border-emerald-500/30 uppercase">
            Finish Line
          </div>

          {/* Render Placed Obstacles */}
          {obstacles.map((obs) => {
            const leftPct = (obs.x / 900) * 100;
            const topPct = (obs.y / 1800) * 100;

            return (
              <div
                key={obs.id}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              >
                {obs.type === 'bumper' && (
                  <div className="w-8 h-8 rounded-full bg-rose-500 border-2 border-rose-300 shadow-lg shadow-rose-500/50 flex items-center justify-center text-[9px] font-black">
                    BUMP
                  </div>
                )}
                {obs.type === 'spinner' && (
                  <div className="w-12 h-12 rounded-full border-2 border-amber-400 bg-amber-500/30 animate-spin flex items-center justify-center">
                    <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                  </div>
                )}
                {obs.type === 'booster' && (
                  <div className="w-7 h-7 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center text-[10px] shadow-lg shadow-emerald-500/50">
                    ⚡
                  </div>
                )}
                {obs.type === 'peg' && (
                  <div className="w-3 h-3 rounded-full bg-slate-200 border border-slate-500 shadow"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
