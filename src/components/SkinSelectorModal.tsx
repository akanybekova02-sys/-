import React from 'react';
import { X, Sparkles, Check, Shirt, Trophy } from 'lucide-react';
import { SkinCategory, SKIN_CATEGORIES, FOOTBALLERS, CARS, ANIMALS } from '../data/skins';
import { COUNTRIES } from '../data/countries';
import { Country } from '../types';

interface SkinSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCategory: SkinCategory;
  onSelectCategory: (category: SkinCategory) => void;
}

export const SkinSelectorModal: React.FC<SkinSelectorModalProps> = ({
  isOpen,
  onClose,
  currentCategory,
  onSelectCategory
}) => {
  if (!isOpen) return null;

  const getDataset = (cat: SkinCategory): Country[] => {
    switch (cat) {
      case 'footballers':
        return FOOTBALLERS;
      case 'cars':
        return CARS;
      case 'animals':
        return ANIMALS;
      default:
        return COUNTRIES;
    }
  };

  const activeItems = getDataset(currentCategory);

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fade-in">
      <div className="bg-slate-900 border-2 border-indigo-500/30 rounded-3xl p-6 sm:p-8 max-w-2xl w-full text-white shadow-2xl flex flex-col gap-6 relative overflow-hidden max-h-[90vh]">
        
        {/* Background Glows */}
        <div className="absolute -top-20 -right-20 w-56 h-56 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-indigo-600 p-0.5 flex items-center justify-center shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-amber-400">
                <Shirt className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-black bg-gradient-to-r from-white via-indigo-100 to-amber-300 bg-clip-text text-transparent">
                Выбор Скинов / Персонажей
              </h3>
              <p className="text-xs text-slate-400">
                Поменяйте обычные мячи на знаменитых футболистов, суперкары или животных
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Cards Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SKIN_CATEGORIES.map((cat) => {
            const isSelected = currentCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`p-3.5 rounded-2xl border text-left flex flex-col gap-2 transition-all relative overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-b from-indigo-950/80 to-slate-900 border-amber-400 shadow-lg shadow-amber-500/10 scale-[1.02]'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-xs">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <h4 className={`text-xs font-black ${isSelected ? 'text-amber-300' : 'text-slate-200'}`}>
                    {cat.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Characters Preview Grid */}
        <div className="flex flex-col gap-2 flex-1 min-h-0 overflow-hidden">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1">
            <span>Включенные участники ({activeItems.length}):</span>
            <span className="text-indigo-400 font-mono text-[11px]">Готовы к забегу</span>
          </div>

          <div className="overflow-y-auto max-h-[260px] pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2">
            {activeItems.map((item) => (
              <div
                key={item.code}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-slate-700 transition-colors"
              >
                {item.flagUrl ? (
                  <img
                    src={item.flagUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 rounded-full object-cover border border-slate-700 shadow-md flex-shrink-0"
                  />
                ) : (
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm shadow-md font-bold flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.avatarEmoji || item.code.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="flex flex-col truncate">
                  <span className="text-xs font-bold text-slate-200 truncate">
                    {item.name}
                  </span>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    {item.avatarEmoji && <span>{item.avatarEmoji}</span>}
                    <span className="font-mono text-[9px] uppercase">{item.code}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Apply */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-400 hidden sm:inline">
            ✨ Смена скинов перезапустит текущую гонку с новыми участниками
          </span>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs tracking-wider uppercase shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Применить Скин и Начать</span>
          </button>
        </div>

      </div>
    </div>
  );
};
