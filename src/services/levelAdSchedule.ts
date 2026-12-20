const INTERSTITIAL_EVERY = 5;

export type LevelAdGame = 'flip-it' | 'flip-sudoku';

/**
 * Flip It keeps every fifth level through 50, then every second level.
 * Flip Sudoku keeps every fifth level through 120, then every third level.
 */
export function levelShowsInterstitial(game: LevelAdGame, levelNumber: number): boolean {
  if (!Number.isInteger(levelNumber) || levelNumber <= 0) return false;
  if (game === 'flip-it' && levelNumber > 50) return levelNumber % 2 === 0;
  if (game === 'flip-sudoku' && levelNumber > 120) return (levelNumber - 120) % 3 === 0;
  return levelNumber % INTERSTITIAL_EVERY === 0;
}
