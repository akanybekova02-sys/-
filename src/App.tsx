import React, { useState, useEffect, useRef, useCallback } from 'react';
import { COUNTRIES } from './data/countries';
import { SKIN_CATEGORIES, FOOTBALLERS, CARS, ANIMALS, SkinCategory } from './data/skins';
import { TRACKS } from './data/tracks';
import { INITIAL_ALL_TIME_STATS } from './data/initialStats';
import { 
  Marble, TrackConfig, GameSettings, Country, 
  TournamentRound, PredictionBet, AllTimeStats, RaceHistoryEntry 
} from './types';
import { initializeMarbles, updatePhysics, preloadImages } from './physics/engine';
import { Header } from './components/Header';
import { RaceCanvas } from './components/RaceCanvas';
import { Leaderboard } from './components/Leaderboard';
import { PredictionModal } from './components/PredictionModal';
import { TournamentView } from './components/TournamentView';
import { TrackBuilder } from './components/TrackBuilder';
import { VictoryModal } from './components/VictoryModal';
import { StatisticsView } from './components/StatisticsView';
import { SkinSelectorModal } from './components/SkinSelectorModal';

export const getDatasetForSkin = (category: SkinCategory): Country[] => {
  switch (category) {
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

export default function App() {
  // Navigation & View State
  const [activeTab, setActiveTab] = useState<'race' | 'tournament' | 'builder' | 'betting' | 'stats'>('race');

  // All-time Statistics State
  const [allTimeStats, setAllTimeStats] = useState<AllTimeStats>(() => {
    try {
      const saved = localStorage.getItem('marble_race_alltime_stats');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_ALL_TIME_STATS;
  });
  
  // Track Selection
  const [tracks, setTracks] = useState<TrackConfig[]>(TRACKS);
  const [currentTrack, setCurrentTrack] = useState<TrackConfig>(TRACKS[0]);

  // Simulation State
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [marbles, setMarbles] = useState<Marble[]>([]);
  const [raceTime, setRaceTime] = useState<number>(0);
  const [winnerMarble, setWinnerMarble] = useState<Marble | null>(null);
  const [topFinishedMarbles, setTopFinishedMarbles] = useState<Marble[]>([]);

  // Coins & Betting State
  const [coins, setCoins] = useState<number>(500);
  const [betCountry, setBetCountry] = useState<Country | null>(null);
  const [betAmount, setBetAmount] = useState<number>(100);
  const [activeBet, setActiveBet] = useState<PredictionBet | null>(null);
  const [coinsWon, setCoinsWon] = useState<number>(0);

  // Tournament State
  const [currentRoundIdx, setCurrentRoundIdx] = useState<number>(0);
  const [tournamentRounds, setTournamentRounds] = useState<TournamentRound[]>([
    {
      roundNumber: 1,
      name: 'Round of 100',
      qualifiedCount: 50,
      competingCountries: COUNTRIES,
      results: []
    },
    {
      roundNumber: 2,
      name: 'Quarter-Finals (50)',
      qualifiedCount: 20,
      competingCountries: [],
      results: []
    },
    {
      roundNumber: 3,
      name: 'Semi-Finals (20)',
      qualifiedCount: 5,
      competingCountries: [],
      results: []
    },
    {
      roundNumber: 4,
      name: 'GRAND FINAL (Top 5)',
      qualifiedCount: 1,
      competingCountries: [],
      results: []
    }
  ]);
  const [tournamentWinner, setTournamentWinner] = useState<Country | null>(null);

  // Skin Selector Modal State
  const [isSkinModalOpen, setIsSkinModalOpen] = useState<boolean>(false);

  // Settings
  const [settings, setSettings] = useState<GameSettings>({
    simSpeed: 0.25, // Ultra slow crawl default so marbles slowly move down track
    soundEnabled: true,
    cameraMode: 'group',
    zoomLevel: 1.8, // Dynamic zoom to see all rolling marbles together
    weather: 'clear',
    skinCategory: 'countries',
    focusedMarbleId: null,
    favoriteCountryCode: null,
    showLabels: true,
    showTrails: true
  });

  // Animation Frame Loop Ref
  const lastTimeRef = useRef<number | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Initialize Marbles on Track Load
  const resetRace = useCallback((track: TrackConfig = currentTrack, countryList?: Country[], categoryOverride?: SkinCategory) => {
    setIsSimulating(false);
    setRaceTime(0);
    setWinnerMarble(null);
    setTopFinishedMarbles([]);
    setCoinsWon(0);

    const activeCategory = categoryOverride || settings.skinCategory;
    const activeList = countryList || getDatasetForSkin(activeCategory);
    const marbleSize = activeCategory === 'footballers' ? 28 : activeCategory === 'cars' ? 24 : 20;
    const initialMarbles = initializeMarbles(activeList, track, marbleSize);
    setMarbles(initialMarbles);

    if (settings.focusedMarbleId) {
      setSettings((prev) => ({ ...prev, focusedMarbleId: null }));
    }
  }, [currentTrack, settings.skinCategory, settings.focusedMarbleId]);

  const handleSelectSkinCategory = (category: SkinCategory) => {
    setSettings((prev) => ({ ...prev, skinCategory: category }));
    const dataset = getDatasetForSkin(category);
    preloadImages(dataset);
    resetRace(currentTrack, dataset, category);
  };

  // Initial load & preloading startup process
  useEffect(() => {
    // Preload all footballer, car, animal, and country profile images into browser memory
    preloadImages([...FOOTBALLERS, ...CARS, ...ANIMALS, ...COUNTRIES]);
    resetRace(currentTrack, COUNTRIES);
  }, []);

  // Handle Marble Finish
  const handleMarbleFinish = useCallback((marble: Marble, rank: number) => {
    if (rank === 1) {
      setWinnerMarble(marble);

      // Check if prediction bet was placed
      if (activeBet && activeBet.countryCode === marble.country.code) {
        const reward = activeBet.amount * 5;
        setCoins((prev) => prev + reward);
        setCoinsWon(reward);
      }

      // Record victory in all-time stats
      setAllTimeStats((prevStats) => {
        const updatedCountryStats = { ...prevStats.countryStats };
        const wCode = marble.country.code;
        const existingW = updatedCountryStats[wCode] || {
          countryCode: wCode,
          countryName: marble.country.name,
          flagUrl: marble.country.flagUrl,
          color: marble.country.color,
          wins: 0,
          podiums: 0,
          racesEntered: 0
        };
        updatedCountryStats[wCode] = {
          ...existingW,
          wins: existingW.wins + 1,
          podiums: existingW.podiums + 1
        };

        // Track Record update
        const updatedTrackRecords = { ...prevStats.trackRecords };
        const currentRecord = updatedTrackRecords[currentTrack.id];
        const finishTimeSec = marble.finishTime || raceTime;

        if (!currentRecord || finishTimeSec < currentRecord.fastestTime) {
          updatedTrackRecords[currentTrack.id] = {
            trackId: currentTrack.id,
            trackName: currentTrack.name,
            fastestTime: finishTimeSec,
            countryCode: marble.country.code,
            countryName: marble.country.name,
            flagUrl: marble.country.flagUrl,
            date: new Date().toISOString().split('T')[0]
          };
        }

        const newLogEntry: RaceHistoryEntry = {
          id: `race-${Date.now()}`,
          trackName: currentTrack.name,
          winnerCode: marble.country.code,
          winnerName: marble.country.name,
          winnerFlag: marble.country.flagUrl,
          winnerTime: finishTimeSec,
          timestamp: 'Just now'
        };

        const newStats: AllTimeStats = {
          ...prevStats,
          totalRaces: prevStats.totalRaces + 1,
          totalMarblesFinished: prevStats.totalMarblesFinished + 1,
          countryStats: updatedCountryStats,
          trackRecords: updatedTrackRecords,
          recentRaces: [newLogEntry, ...prevStats.recentRaces.slice(0, 15)]
        };

        try {
          localStorage.setItem('marble_race_alltime_stats', JSON.stringify(newStats));
        } catch (e) {}

        return newStats;
      });
    }

    setTopFinishedMarbles((prev) => {
      if (prev.some((m) => m.id === marble.id)) return prev;
      return [...prev, marble];
    });
  }, [activeBet, currentTrack, raceTime]);

  // Main Simulation Step Loop
  useEffect(() => {
    if (!isSimulating) {
      lastTimeRef.current = null;
      return;
    }

    let isUnmounted = false;

    const step = (now: number) => {
      if (isUnmounted) return;

      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }

      const deltaMs = Math.min(now - lastTimeRef.current, 50); // Cap delta to avoid large lag leaps
      lastTimeRef.current = now;

      const dt = (deltaMs / 1000) * settings.simSpeed;

      setRaceTime((prevTime) => prevTime + dt);

      setMarbles((prevMarbles) => {
        const { marbles: updated, finishedCount } = updatePhysics(
          prevMarbles,
          currentTrack,
          dt,
          settings.soundEnabled,
          raceTime,
          handleMarbleFinish,
          undefined,
          settings.weather
        );

        // In Elimination mode, if only 1 marble remains, crown winner!
        if (currentTrack.isElimination && !winnerMarble) {
          const alive = updated.filter((m) => !m.eliminated);
          if (alive.length === 1) {
            const champion = alive[0];
            champion.finished = true;
            champion.finishRank = 1;
            setWinnerMarble(champion);
            setTopFinishedMarbles([champion]);
            setIsSimulating(false);
          }
        }

        return [...updated];
      });

      animFrameRef.current = requestAnimationFrame(step);
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      isUnmounted = true;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isSimulating, currentTrack, settings.simSpeed, settings.soundEnabled, raceTime, handleMarbleFinish, winnerMarble]);

  // Nudge marbles force blast
  const handleNudge = () => {
    setMarbles((prev) =>
      prev.map((m) => {
        if (m.finished || m.eliminated) return m;
        return {
          ...m,
          vx: m.vx + (Math.random() - 0.5) * 8,
          vy: m.vy - Math.random() * 6 - 2
        };
      })
    );
  };

  // Track switch
  const handleSelectTrack = (track: TrackConfig) => {
    setCurrentTrack(track);
    resetRace(track, COUNTRIES);
  };

  // Update Settings
  const handleUpdateSettings = (newSettings: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  // Select Marble focus
  const handleSelectMarble = (marble: Marble) => {
    setSettings((prev) => ({
      ...prev,
      focusedMarbleId: prev.focusedMarbleId === marble.id ? null : marble.id,
      cameraMode: 'leader'
    }));
  };

  // Confirm Bet
  const handleConfirmBet = () => {
    if (!betCountry || coins < betAmount) return;
    setCoins((prev) => prev - betAmount);
    setActiveBet({ countryCode: betCountry.code, amount: betAmount });
    setActiveTab('race');
  };

  // Custom Track Play
  const handleCustomTrackPlay = (customTrack: TrackConfig) => {
    setTracks((prev) => [customTrack, ...prev]);
    setCurrentTrack(customTrack);
    setActiveTab('race');
    resetRace(customTrack, COUNTRIES);
  };

  // Tournament Step
  const handleStartTournamentRound = () => {
    const round = tournamentRounds[currentRoundIdx];
    if (!round) return;

    setActiveTab('race');
    resetRace(currentTrack, round.competingCountries);
    setIsSimulating(true);
  };

  const handleResetTournament = () => {
    setCurrentRoundIdx(0);
    setTournamentWinner(null);
    setTournamentRounds([
      {
        roundNumber: 1,
        name: 'Round of 100',
        qualifiedCount: 50,
        competingCountries: COUNTRIES,
        results: []
      },
      {
        roundNumber: 2,
        name: 'Quarter-Finals (50)',
        qualifiedCount: 20,
        competingCountries: [],
        results: []
      },
      {
        roundNumber: 3,
        name: 'Semi-Finals (20)',
        qualifiedCount: 5,
        competingCountries: [],
        results: []
      },
      {
        roundNumber: 4,
        name: 'GRAND FINAL (Top 5)',
        qualifiedCount: 1,
        competingCountries: [],
        results: []
      }
    ]);
    setActiveTab('tournament');
  };

  const handleResetStats = () => {
    try {
      localStorage.removeItem('marble_race_alltime_stats');
    } catch (e) {}
    setAllTimeStats(INITIAL_ALL_TIME_STATS);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased overflow-x-hidden selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header & Simulation Controls */}
      <Header
        tracks={tracks}
        currentTrack={currentTrack}
        onSelectTrack={handleSelectTrack}
        isSimulating={isSimulating}
        onToggleSimulate={() => setIsSimulating(!isSimulating)}
        onResetRace={() => resetRace(currentTrack)}
        onNudge={handleNudge}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        coins={coins}
        onOpenSkinModal={() => setIsSkinModalOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        {activeTab === 'race' && (
          <div className="flex-1 flex flex-row w-full h-[calc(100vh-110px)] overflow-hidden">
            {/* Canvas Viewport */}
            <div className="flex-1 relative h-full min-w-0">
              <RaceCanvas
                marbles={marbles}
                track={currentTrack}
                settings={settings}
                onSelectMarble={handleSelectMarble}
                winnerMarble={winnerMarble}
                onUpdateSettings={handleUpdateSettings}
                isSimulating={isSimulating}
                raceTime={raceTime}
              />
            </div>

            {/* Live Leaderboard Sidebar (Правая сторона) */}
            <Leaderboard
              marbles={marbles}
              track={currentTrack}
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onFocusMarble={handleSelectMarble}
              raceTime={raceTime}
            />
          </div>
        )}

        {activeTab === 'tournament' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950">
            <TournamentView
              currentRoundIndex={currentRoundIdx}
              rounds={tournamentRounds}
              onStartRoundRace={handleStartTournamentRound}
              onResetTournament={handleResetTournament}
              winnerCountry={tournamentWinner}
            />
          </div>
        )}

        {activeTab === 'betting' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950">
            <PredictionModal
              countries={getDatasetForSkin(settings.skinCategory)}
              coins={coins}
              selectedCountry={betCountry}
              onSelectCountry={setBetCountry}
              betAmount={betAmount}
              onChangeBetAmount={setBetAmount}
              onConfirmBet={handleConfirmBet}
            />
          </div>
        )}

        {activeTab === 'builder' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950">
            <TrackBuilder onSaveAndPlay={handleCustomTrackPlay} />
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-950">
            <StatisticsView
              stats={allTimeStats}
              tracks={tracks}
              onResetStats={handleResetStats}
            />
          </div>
        )}

      </main>

      {/* Skin / Character Selection Modal */}
      <SkinSelectorModal
        isOpen={isSkinModalOpen}
        onClose={() => setIsSkinModalOpen(false)}
        currentCategory={settings.skinCategory}
        onSelectCategory={handleSelectSkinCategory}
      />

      {/* Winner Podium Celebration Modal */}
      {winnerMarble && activeTab === 'race' && (
        <VictoryModal
          topMarbles={topFinishedMarbles}
          onPlayAgain={() => resetRace(currentTrack)}
          coinsEarned={coinsWon}
        />
      )}
    </div>
  );
}
