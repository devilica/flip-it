export type GameMode = 'flip-it' | 'flip-sudoku' | 'flip-code';

export interface LeaderboardConfig {
  id: string;
  /** Largest score this mode can honestly produce. Daily play has no last day. */
  maxScore: number;
}

/** One entry per game. A new mode is another key and one submit call at its win. */
export const LEADERBOARDS: Record<GameMode, LeaderboardConfig> = {
  'flip-it': { id: 'CgkIoM_MoesMEAIQAQ', maxScore: 1_000_000 },
  'flip-sudoku': { id: 'CgkIoM_MoesMEAIQAg', maxScore: 1_000_000 },
  'flip-code': { id: 'CgkIoM_MoesMEAIQAw', maxScore: 1_000_000 },
};

export const GAME_MODES = Object.keys(LEADERBOARDS) as GameMode[];
