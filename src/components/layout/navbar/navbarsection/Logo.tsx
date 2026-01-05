"use client";

import React from 'react';
import { useTranslation } from '@/i18n';

interface LogoProps {
    className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
    const { t } = useTranslation('home');

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">B</span>
            </div>

            <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-lg">{t('navbar.logo.name')}</span>
                <span className="text-gray-400 text-xs">{t('navbar.logo.subtitle')}</span>
            </div>
        </div>
    );
}
