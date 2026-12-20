import { openOnce, resetOpenOnce } from '../openOnce';

describe('openOnce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    resetOpenOnce();
  });

  afterEach(() => {
    resetOpenOnce();
    jest.useRealTimers();
  });

  it('runs the first tap and ignores taps until the lock clears', () => {
    const go = jest.fn();
    openOnce(go);
    openOnce(go);
    openOnce(go);
    expect(go).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(700);
    openOnce(go);
    expect(go).toHaveBeenCalledTimes(2);
  });
});
