import { useInView } from './useInView';
import { useReducedMotion } from './useReducedMotion';

interface UseAnimationOptions {
    threshold?: number;
    rootMargin?: string;
    triggerOnce?: boolean;
}

export function useAnimation(options: UseAnimationOptions = {}) {
    const { ref, isInView } = useInView(options);
    const prefersReducedMotion = useReducedMotion();

    const shouldAnimate = isInView && !prefersReducedMotion;

    return {
        ref,
        isInView,
        shouldAnimate,
        className: shouldAnimate ? 'animate-in' : 'animate-out',
    };
}
