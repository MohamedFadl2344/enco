import { useInView } from './useInView';
import { useReducedMotion } from './useReducedMotion';

interface UseScrollAnimationOptions {
    threshold?: number;
    rootMargin?: string;
    triggerOnce?: boolean;
}

export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
    const { threshold = 0.05, rootMargin = '50px', triggerOnce = true } = options;
    const { ref, isInView } = useInView({ threshold, rootMargin, triggerOnce });
    const prefersReducedMotion = useReducedMotion();

    const shouldAnimate = isInView && !prefersReducedMotion;

    return {
        ref,
        isInView,
        shouldAnimate,
        className: shouldAnimate ? 'scroll-animate-in' : '',
    };
}
