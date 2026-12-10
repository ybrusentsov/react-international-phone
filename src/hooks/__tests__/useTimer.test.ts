import { act, renderHook } from '@testing-library/react';

import { useTimer } from '../useTimer';

describe('useTimer', () => {
  test('Should return check function', () => {
    const DELAY_MS = 1000;
    const currentDate = new Date();
    jest.useFakeTimers().setSystemTime(currentDate.setMilliseconds(0));

    const { result } = renderHook(() => useTimer());

    act(() => {
      const value = result.current.check();
      expect(value).toBeUndefined();
    });

    jest.useFakeTimers().setSystemTime(currentDate.setMilliseconds(DELAY_MS));

    act(() => {
      const value = result.current.check();
      expect(value).toBeGreaterThanOrEqual(DELAY_MS);
    });

    jest.useRealTimers();
  });

  test('Should not read the clock while rendering', () => {
    const now = jest.spyOn(Date, 'now');

    const { result, rerender } = renderHook(() => useTimer());
    rerender();

    expect(now).not.toHaveBeenCalled();

    act(() => {
      result.current.check();
    });
    expect(now).toHaveBeenCalledTimes(1);

    now.mockRestore();
  });
});
