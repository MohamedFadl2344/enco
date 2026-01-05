import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'ar' | 'en';
export type Direction = 'rtl' | 'ltr';

interface LanguageState {
    language: Language;
    direction: Direction;
    setLanguage: (language: Language) => void;
    toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageState>()(
    persist(
        (set, get) => ({
            language: 'ar',
            direction: 'rtl',

            setLanguage: (language: Language) => {
                const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

                if (typeof document !== 'undefined') {
                    document.documentElement.dir = direction;
                    document.documentElement.lang = language;
                }

                set({ language, direction });
            },

            toggleLanguage: () => {
                const currentLanguage = get().language;
                const newLanguage: Language = currentLanguage === 'ar' ? 'en' : 'ar';
                get().setLanguage(newLanguage);
            },
        }),
        {
            name: 'language-storage',
            partialize: (state) => ({
                language: state.language,
                direction: state.direction,
            }),
            onRehydrateStorage: () => (state) => {
                if (state && typeof document !== 'undefined') {
                    document.documentElement.dir = state.direction;
                    document.documentElement.lang = state.language;
                }
            },
        }
    )
);

export const useCurrentLanguage = () => useLanguageStore((state) => state.language);
export const useDirection = () => useLanguageStore((state) => state.direction);
