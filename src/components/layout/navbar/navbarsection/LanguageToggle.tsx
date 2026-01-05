"use client";

import React from 'react';
import { FaGlobe } from 'react-icons/fa';
import { useLanguage } from '@/i18n';

export default function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/60 border border-white/10 hover:border-amber-500/50 transition-all duration-200 group"
            aria-label={language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
        >
            {/* Globe Icon */}
            <div className="w-7 h-7 bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-md flex items-center justify-center group-hover:scale-110 transition-transform">
                <FaGlobe className="text-amber-500 text-xs" />
            </div>

            {/* Language Text */}
            <span className="text-white text-xs font-bold uppercase tracking-wide">{language}</span>
        </button>
    );
}
