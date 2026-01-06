"use client";

import React from 'react';
import { FaBuilding, FaCog, FaBolt, FaTasks, FaSearch, FaRulerCombined } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks';
import { useTranslation } from '@/i18n';
import { IconType } from 'react-icons';

export default function ServiceGrid() {
    const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.05 });
    const { t, translations } = useTranslation('home');

    const icons = [FaBuilding, FaCog, FaRulerCombined, FaBolt, FaTasks, FaSearch];

    return (
        <>
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
                <div className="flex-1">
                    <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        <span className="text-amber-500 text-sm font-medium">{t('services.badge')}</span>
                    </div>
                    <h2
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
                        dangerouslySetInnerHTML={{
                            __html: t('services.title')
                                .replace('<gradient>', '<span class="gradient-text">')
                                .replace('</gradient>', '</span>')
                        }}
                    />
                </div>

                <div className="flex-1 max-w-xl">
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed text-right">
                        {t('services.description')}
                    </p>
                </div>
            </div>

            <div
                ref={ref as React.RefObject<HTMLDivElement>}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {translations.services?.items?.map((service: any, index: number) => {
                    const Icon = icons[index];
                    return (
                        <div
                            key={index}
                            className={`group relative bg-gradient-to-b from-slate-900/60 to-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-8 min-h-[240px] hover:border-amber-500/30 transition-all duration-300 ${shouldAnimate ? 'stagger-item' : 'animate-hidden'}`}
                        >
                            <div className="absolute top-6 right-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="text-xl text-slate-950" />
                                </div>
                            </div>

                            <div className="flex flex-col h-full justify-end">
                                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 text-right">
                                    {service.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-sm md:text-base text-right">
                                    {service.description}
                                </p>
                            </div>

                            <div className="absolute bottom-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl"></div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-16 text-center">
                <p className="text-gray-400 mb-6">
                    {t('services.cta.text')}
                </p>
                <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-8 py-4 rounded-lg text-base font-bold hover:from-amber-400 hover:to-amber-500 transition-all duration-200 shadow-lg hover:shadow-amber-500/30">
                    {t('services.cta.button')}
                </button>
            </div>
        </>
    );
}
