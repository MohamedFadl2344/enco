import { useLanguageStore, useCurrentLanguage, useDirection, type Language } from './languageStore';
import { useCallback, useMemo } from 'react';
import React from 'react';

type TranslationKeys = Record<string, any>;

const translationsCache: Record<string, Record<string, TranslationKeys>> = {};
const preloadPromises: Record<string, Promise<TranslationKeys>> = {};

async function loadTranslation(language: Language, namespace: string): Promise<TranslationKeys> {
    const cacheKey = `${language}:${namespace}`;

    if (translationsCache[language]?.[namespace]) {
        return translationsCache[language][namespace];
    }

    if (cacheKey in preloadPromises) {
        return preloadPromises[cacheKey];
    }

    preloadPromises[cacheKey] = (async () => {
        try {
            const translations = await import(`@/locales/${language}/${namespace}.json`);

            if (!translationsCache[language]) {
                translationsCache[language] = {};
            }
            translationsCache[language][namespace] = translations.default || translations;

            return translationsCache[language][namespace];
        } catch (error) {
            console.error(`Failed to load translation: ${language}/${namespace}`, error);
            return {};
        } finally {
            delete preloadPromises[cacheKey];
        }
    })();

    return preloadPromises[cacheKey];
}

function getNestedValue(obj: any, path: string): string {
    return path.split('.').reduce((current, key) => current?.[key], obj) || path;
}

export function useTranslation(namespace: string = 'home') {
    const language = useCurrentLanguage();
    const [translations, setTranslations] = React.useState<TranslationKeys>(() => {
        return translationsCache[language]?.[namespace] || {};
    });
    const [isLoading, setIsLoading] = React.useState(() => {
        return !translationsCache[language]?.[namespace];
    });

    React.useEffect(() => {
        if (translationsCache[language]?.[namespace]) {
            setTranslations(translationsCache[language][namespace]);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        loadTranslation(language, namespace).then((data) => {
            setTranslations(data);
            setIsLoading(false);
        });
    }, [language, namespace]);

    const t = useCallback(
        (key: string, params?: Record<string, string | number>): string => {
            if (isLoading) return '';

            let value = getNestedValue(translations, key);

            if (params) {
                Object.entries(params).forEach(([paramKey, paramValue]) => {
                    value = value.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(paramValue));
                });
            }

            return value;
        },
        [translations, isLoading]
    );

    return {
        t,
        language,
        isLoading,
        translations,
    };
}

export function useLanguage() {
    const { language, direction, setLanguage, toggleLanguage } = useLanguageStore();

    return {
        language,
        direction,
        setLanguage,
        toggleLanguage,
        isRTL: direction === 'rtl',
        isArabic: language === 'ar',
    };
}

export async function preloadTranslations(language: Language, namespace: string = 'home') {
    return loadTranslation(language, namespace);
}

export type { Language, Direction } from './languageStore';
export { useCurrentLanguage, useDirection } from './languageStore';
