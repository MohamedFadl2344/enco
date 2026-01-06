"use client";

import React from 'react';
import { FaBriefcase, FaUsers, FaCog } from 'react-icons/fa';
import { IconType } from 'react-icons';
import { useScrollAnimation } from '@/hooks';
import { useTranslation } from '@/i18n';

export default function AboutFeatures() {
    const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.05 });
    const { t, translations } = useTranslation('home');

    const icons = [FaCog, FaUsers, FaBriefcase];

    return (
        <>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16">
                <div className="flex-1">
                    <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        <span className="text-amber-500 text-sm font-medium">{t('about.badge')}</span>
                    </div>
                    <h2
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
                        dangerouslySetInnerHTML={{
                            __html: t('about.title')
                                .replace('<gradient>', '<span class="gradient-text">')
                                .replace('</gradient>', '</span>')
                                .replace('<br/>', '<br />')
                        }}
                    />
                </div>

                <div className="flex-1 max-w-xl">
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                        {t('about.description')}
                    </p>
                </div>
            </div>

            <div
                ref={ref as React.RefObject<HTMLDivElement>}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {translations.about?.features?.map((feature: any, index: number) => {
                    const Icon = icons[index];
                    return (
                        <div
                            key={index}
                            className={`relative bg-gradient-to-b from-slate-900/60 to-slate-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-8 min-h-[280px] hover:border-amber-500/30 transition-all duration-300 group ${shouldAnimate ? 'stagger-item' : 'animate-hidden'}`}
                        >
                            <div className="absolute top-6 right-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="text-xl text-slate-950" />
                                </div>
                            </div>

                            <div className="flex flex-col h-full justify-end">
                                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 text-right">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-sm md:text-base text-right">
                                    {feature.description}
                                </p>
                            </div>

                            <div className="absolute bottom-0 right-0 left-0 h-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    );
                })}
            </div>
        </>
    );
}
