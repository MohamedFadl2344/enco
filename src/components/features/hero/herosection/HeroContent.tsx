"use client";

import React from 'react';
import { useTranslation } from '@/i18n';

export default function HeroContent() {
    const { t, isLoading } = useTranslation('home');

    // Don't render until translations are loaded
    if (isLoading) {
        return (
            <div className="relative z-10 max-w-4xl mx-auto text-center px-4 min-h-[400px] flex items-center justify-center">
                <div className="w-8 h-8 border-4 border-amber-500/30 border-t-amber-500 rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-6 fade-in-down">
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                <span className="text-amber-500 text-sm font-medium">
                    {t('hero.badge')}
                </span>
            </div>

            <h1
                className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight fade-in-up"
                style={{ animationDelay: '0.1s' }}
                dangerouslySetInnerHTML={{
                    __html: t('hero.title')
                        .replace('<gradient>', '<span class="gradient-text">')
                        .replace('</gradient>', '</span>')
                        .replace('<br/>', '<br />')
                }}
            />

            <p
                className="text-gray-400 text-base md:text-lg lg:text-xl leading-relaxed mb-8 max-w-3xl mx-auto fade-in-up"
                style={{ animationDelay: '0.2s' }}
            >
                {t('hero.description')}
            </p>

            <div
                className="flex flex-col sm:flex-row items-center justify-center gap-4 scale-in"
                style={{ animationDelay: '0.3s' }}
            >
                <button className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-8 py-4 rounded-lg text-base font-bold hover:from-amber-400 hover:to-amber-500 transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:scale-105">
                    {t('hero.buttons.primary')}
                </button>
                <button className="w-full sm:w-auto bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-lg text-base font-bold hover:bg-white/10 hover:border-white/30 transition-all duration-200">
                    {t('hero.buttons.secondary')}
                </button>
            </div>
        </div>
    );
}
