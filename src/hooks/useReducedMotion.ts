import { useEffect, useState } from 'react';

/**
 * Hook للكشف عن تفضيلات المستخدم للحركة
 * يحترم إعدادات النظام prefers-reduced-motion
 * @returns shouldReduceMotion - هل يجب تقليل الحركة
 */
export function useReducedMotion() {
    const [shouldReduceMotion, setShouldReduceMotion] = useState(false);

    useEffect(() => {
        // التحقق من دعم المتصفح
        if (typeof window === 'undefined') return;

        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

        // تعيين القيمة الأولية
        setShouldReduceMotion(mediaQuery.matches);

        // الاستماع للتغييرات
        const handleChange = (event: MediaQueryListEvent) => {
            setShouldReduceMotion(event.matches);
        };

        // دعم المتصفحات القديمة والحديثة
        if (mediaQuery.addEventListener) {
            mediaQuery.addEventListener('change', handleChange);
        } else {
            // @ts-ignore - للمتصفحات القديمة
            mediaQuery.addListener(handleChange);
        }

        return () => {
            if (mediaQuery.removeEventListener) {
                mediaQuery.removeEventListener('change', handleChange);
            } else {
                // @ts-ignore - للمتصفحات القديمة
                mediaQuery.removeListener(handleChange);
            }
        };
    }, []);

    return shouldReduceMotion;
}
