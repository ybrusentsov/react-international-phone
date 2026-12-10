import { useCallback, useMemo, useRef } from 'react';

export const useTimer = () => {
  // Set on the first check() call, not during render: reading the clock while
  // rendering makes the render impure (e.g. prerendering frameworks reject it).
  const lastTimeRef = useRef<number>();

  /**
   * @returns a milliseconds difference from the last check() call.
   * On first call returns undefined
   */
  const check = useCallback(() => {
    const newTime = Date.now();
    const difference =
      lastTimeRef.current !== undefined
        ? newTime - lastTimeRef.current
        : undefined;

    lastTimeRef.current = newTime;

    return difference;
  }, []);

  return useMemo(
    () => ({
      check,
    }),
    [check],
  );
};
