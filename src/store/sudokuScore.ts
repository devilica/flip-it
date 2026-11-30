interface DailyScore {
  dailyCleared: string | null;
  dailyStars: number;
  dailyBest: number | null;
}

/** Adds a daily result. The same day keeps the higher star count and adds only the difference. */
export function applyDailyClear(state: DailyScore, dateKey: string, stars: number): DailyScore {
  const sameDay = state.dailyCleared === dateKey;
  const previousBest = sameDay ? (state.dailyBest ?? 0) : 0;
  return {
    dailyCleared: dateKey,
    dailyStars: state.dailyStars + Math.max(0, stars - previousBest),
    dailyBest: Math.max(previousBest, stars),
  };
}

export function sudokuLeaderboardScore(state: { stars: Record<string, number>; dailyStars: number }): number {
  return Object.values(state.stars).reduce((sum, value) => sum + value, 0) + state.dailyStars;
}
