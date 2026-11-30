import { applyDailyClear, sudokuLeaderboardScore } from '../sudokuScore';

const blank = { dailyCleared: null, dailyStars: 0, dailyBest: null };

describe('sudoku daily score', () => {
  it('adds a new day and ignores a worse replay', () => {
    const first = applyDailyClear(blank, '20261130', 2);
    expect(first).toEqual({ dailyCleared: '20261130', dailyStars: 2, dailyBest: 2 });
    const worse = applyDailyClear(first, '20261130', 1);
    expect(worse.dailyStars).toBe(2);
    expect(worse.dailyBest).toBe(2);
  });

  it('adds only the improvement on the same day and the full score on the next day', () => {
    const better = applyDailyClear(applyDailyClear(blank, '20261130', 2), '20261130', 3);
    expect(better.dailyStars).toBe(3);
    const next = applyDailyClear(better, '20261201', 1);
    expect(next.dailyStars).toBe(4);
    expect(next.dailyBest).toBe(1);
    expect(sudokuLeaderboardScore({ stars: { '4': 3 }, dailyStars: next.dailyStars })).toBe(7);
  });
});
