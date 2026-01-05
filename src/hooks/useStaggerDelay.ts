import { useMemo } from 'react';

interface UseStaggerDelayOptions {
    baseDelay?: number;
    increment?: number;
    maxDelay?: number;
}

/**
 * Hook لحساب التأخير التدريجي للعناصر المتعددة
 * @param index - رقم العنصر
 * @param options - خيارات التأخير
 * @returns delay - التأخير المحسوب
 */
export function useStaggerDelay(
    index: number,
    options: UseStaggerDelayOptions = {}
) {
    const {
        baseDelay = 0,
        increment = 0.1,
        maxDelay = 1,
    } = options;

    const delay = useMemo(() => {
        const calculated = baseDelay + (index * increment);
        return Math.min(calculated, maxDelay);
    }, [index, baseDelay, increment, maxDelay]);

    return delay;
}
