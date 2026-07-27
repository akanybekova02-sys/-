import { AllTimeStats } from '../types';

export const INITIAL_ALL_TIME_STATS: AllTimeStats = {
  totalRaces: 24,
  totalMarblesFinished: 2180,
  trackRecords: {
    'classic-downhill': {
      trackId: 'classic-downhill',
      trackName: 'Classic Downhill',
      fastestTime: 18.42,
      countryCode: 'br',
      countryName: 'Brazil',
      flagUrl: 'https://flagcdn.com/w80/br.png',
      date: '2026-07-26'
    },
    'peg-chaos': {
      trackId: 'peg-chaos',
      trackName: 'Peg Chaos Pinball',
      fastestTime: 24.85,
      countryCode: 'us',
      countryName: 'United States',
      flagUrl: 'https://flagcdn.com/w80/us.png',
      date: '2026-07-25'
    },
    'funnel-vortex': {
      trackId: 'funnel-vortex',
      trackName: 'Funnel Vortex Maze',
      fastestTime: 31.12,
      countryCode: 'jp',
      countryName: 'Japan',
      flagUrl: 'https://flagcdn.com/w80/jp.png',
      date: '2026-07-26'
    },
    'halfpipe-mania': {
      trackId: 'halfpipe-mania',
      trackName: 'Halfpipe Slalom',
      fastestTime: 21.05,
      countryCode: 'de',
      countryName: 'Germany',
      flagUrl: 'https://flagcdn.com/w80/de.png',
      date: '2026-07-27'
    },
    'elimination-arena': {
      trackId: 'elimination-arena',
      trackName: 'Elimination Arena',
      fastestTime: 29.64,
      countryCode: 'fr',
      countryName: 'France',
      flagUrl: 'https://flagcdn.com/w80/fr.png',
      date: '2026-07-27'
    }
  },
  countryStats: {
    br: {
      countryCode: 'br',
      countryName: 'Brazil',
      flagUrl: 'https://flagcdn.com/w80/br.png',
      color: '#009c3b',
      wins: 5,
      podiums: 12,
      racesEntered: 24
    },
    us: {
      countryCode: 'us',
      countryName: 'United States',
      flagUrl: 'https://flagcdn.com/w80/us.png',
      color: '#3c3b6e',
      wins: 4,
      podiums: 10,
      racesEntered: 24
    },
    de: {
      countryCode: 'de',
      countryName: 'Germany',
      flagUrl: 'https://flagcdn.com/w80/de.png',
      color: '#dd0000',
      wins: 3,
      podiums: 8,
      racesEntered: 24
    },
    jp: {
      countryCode: 'jp',
      countryName: 'Japan',
      flagUrl: 'https://flagcdn.com/w80/jp.png',
      color: '#bc002d',
      wins: 3,
      podiums: 7,
      racesEntered: 24
    },
    fr: {
      countryCode: 'fr',
      countryName: 'France',
      flagUrl: 'https://flagcdn.com/w80/fr.png',
      color: '#002395',
      wins: 2,
      podiums: 6,
      racesEntered: 24
    },
    gb: {
      countryCode: 'gb',
      countryName: 'United Kingdom',
      flagUrl: 'https://flagcdn.com/w80/gb.png',
      color: '#012169',
      wins: 2,
      podiums: 5,
      racesEntered: 24
    },
    it: {
      countryCode: 'it',
      countryName: 'Italy',
      flagUrl: 'https://flagcdn.com/w80/it.png',
      color: '#009246',
      wins: 2,
      podiums: 5,
      racesEntered: 24
    },
    ca: {
      countryCode: 'ca',
      countryName: 'Canada',
      flagUrl: 'https://flagcdn.com/w80/ca.png',
      color: '#ff0000',
      wins: 1,
      podiums: 4,
      racesEntered: 24
    },
    es: {
      countryCode: 'es',
      countryName: 'Spain',
      flagUrl: 'https://flagcdn.com/w80/es.png',
      color: '#aa151b',
      wins: 1,
      podiums: 3,
      racesEntered: 24
    },
    ar: {
      countryCode: 'ar',
      countryName: 'Argentina',
      flagUrl: 'https://flagcdn.com/w80/ar.png',
      color: '#74acdf',
      wins: 1,
      podiums: 3,
      racesEntered: 24
    }
  },
  recentRaces: [
    {
      id: 'race-101',
      trackName: 'Classic Downhill',
      winnerCode: 'br',
      winnerName: 'Brazil',
      winnerFlag: 'https://flagcdn.com/w80/br.png',
      winnerTime: 18.42,
      secondCode: 'us',
      thirdCode: 'jp',
      timestamp: 'Today, 10:45 AM'
    },
    {
      id: 'race-100',
      trackName: 'Peg Chaos Pinball',
      winnerCode: 'us',
      winnerName: 'United States',
      winnerFlag: 'https://flagcdn.com/w80/us.png',
      winnerTime: 24.85,
      secondCode: 'de',
      thirdCode: 'fr',
      timestamp: 'Today, 10:30 AM'
    },
    {
      id: 'race-99',
      trackName: 'Funnel Vortex Maze',
      winnerCode: 'jp',
      winnerName: 'Japan',
      winnerFlag: 'https://flagcdn.com/w80/jp.png',
      winnerTime: 31.12,
      secondCode: 'gb',
      thirdCode: 'it',
      timestamp: 'Yesterday, 06:15 PM'
    },
    {
      id: 'race-98',
      trackName: 'Halfpipe Slalom',
      winnerCode: 'de',
      winnerName: 'Germany',
      winnerFlag: 'https://flagcdn.com/w80/de.png',
      winnerTime: 21.05,
      secondCode: 'br',
      thirdCode: 'ca',
      timestamp: 'Yesterday, 04:20 PM'
    }
  ]
};
