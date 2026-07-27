export interface Country {
  code: string;       // e.g. "us", "br", "jp"
  name: string;       // e.g. "United States"
  flagUrl: string;    // Flag CDN image or avatar image
  color: string;      // Primary color representation
  avatarEmoji?: string; // Optional emoji/icon avatar
}

export interface Vector2D {
  x: number;
  y: number;
}

export interface Marble {
  id: string;
  country: Country;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  mass: number;
  finished: boolean;
  finishTime?: number;
  finishRank?: number;
  eliminated: boolean;
  trail: Vector2D[];
  color: string;
  imageLoaded?: boolean;
  imageObj?: HTMLImageElement;
  nitroTime?: number;
  shieldTime?: number;
}

export type ObstacleType = 
  | 'peg' 
  | 'bumper' 
  | 'spinner' 
  | 'booster' 
  | 'funnel' 
  | 'wall' 
  | 'teleport' 
  | 'hazard';

export interface Obstacle {
  id: string;
  type: ObstacleType;
  x: number;
  y: number;
  radius?: number;
  width?: number;
  height?: number;
  rotation?: number;
  rotationSpeed?: number;
  restitution?: number; // bounciness (e.g. 1.8 for elastic bumpers)
  boostPower?: number;
  targetPortalId?: string; // For teleporters
  points?: Vector2D[]; // For poly wall segments
}

export interface FinishLine {
  y: number;
  x1: number;
  x2: number;
}

export interface TrackConfig {
  id: string;
  name: string;
  description: string;
  icon: string;
  width: number;
  height: number;
  gravity: number;
  friction: number;
  restitution: number;
  startArea: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  finishLine: FinishLine;
  obstacles: Obstacle[];
  hasWalls?: boolean;
  isElimination?: boolean;
}

export type CameraMode = 'group' | 'leader' | 'focus' | 'full';
export type WeatherType = 'clear' | 'rain' | 'snow' | 'storm';

export interface TrackRecord {
  trackId: string;
  trackName: string;
  fastestTime: number; // in seconds
  countryCode: string;
  countryName: string;
  flagUrl: string;
  date: string;
}

export interface CountryWinStats {
  countryCode: string;
  countryName: string;
  flagUrl: string;
  color: string;
  wins: number;
  podiums: number; // 1st, 2nd, 3rd
  racesEntered: number;
}

export interface RaceHistoryEntry {
  id: string;
  trackName: string;
  winnerCode: string;
  winnerName: string;
  winnerFlag: string;
  winnerTime: number;
  secondCode?: string;
  thirdCode?: string;
  timestamp: string;
}

export interface AllTimeStats {
  totalRaces: number;
  totalMarblesFinished: number;
  countryStats: Record<string, CountryWinStats>;
  trackRecords: Record<string, TrackRecord>;
  recentRaces: RaceHistoryEntry[];
}

export interface GameSettings {
  simSpeed: number; // 0.1, 0.25, 0.5, 1, 2, 5
  soundEnabled: boolean;
  voiceCommentaryEnabled?: boolean;
  textCommentaryEnabled?: boolean;
  cameraMode: CameraMode;
  zoomLevel: number; // 1.0 (Normal), 1.8 (Zoom), 2.5 (Macro Close-up), 4.0 (Extreme Zoom)
  weather: WeatherType;
  skinCategory: 'countries' | 'footballers' | 'cars' | 'animals';
  focusedMarbleId: string | null;
  favoriteCountryCode: string | null;
  showLabels: boolean;
  showTrails: boolean;
  chaosMode?: boolean;
  activeTool?: 'boost' | 'bomb' | 'magnet' | 'nudge' | null;
}

export interface PredictionBet {
  countryCode: string;
  amount: number;
}

export interface PlayerStats {
  coins: number;
  wins: number;
  racesPlayed: number;
  favoriteCountry: string | null;
}

export interface TournamentRound {
  roundNumber: number;
  name: string;
  qualifiedCount: number;
  competingCountries: Country[];
  results: { countryCode: string; rank: number; time: number }[];
}
