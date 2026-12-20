import { levelShowsInterstitial } from '../levelAdSchedule';

describe('levelShowsInterstitial', () => {
  it('keeps every fifth Flip It level through 50, then every second level', () => {
    expect(levelShowsInterstitial('flip-it', 5)).toBe(true);
    expect(levelShowsInterstitial('flip-it', 50)).toBe(true);
    expect(levelShowsInterstitial('flip-it', 51)).toBe(false);
    expect(levelShowsInterstitial('flip-it', 52)).toBe(true);
    expect(levelShowsInterstitial('flip-it', 53)).toBe(false);
    expect(levelShowsInterstitial('flip-it', 4)).toBe(false);
  });

  it('keeps every fifth Sudoku level through 120, then every third level', () => {
    expect(levelShowsInterstitial('flip-sudoku', 5)).toBe(true);
    expect(levelShowsInterstitial('flip-sudoku', 120)).toBe(true);
    expect(levelShowsInterstitial('flip-sudoku', 121)).toBe(false);
    expect(levelShowsInterstitial('flip-sudoku', 122)).toBe(false);
    expect(levelShowsInterstitial('flip-sudoku', 123)).toBe(true);
    expect(levelShowsInterstitial('flip-sudoku', 125)).toBe(false);
    expect(levelShowsInterstitial('flip-sudoku', 126)).toBe(true);
  });
});
