"use client";

import React from 'react';
import Image from 'next/image';
import { FaArrowLeft } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks';
import { useTranslation } from '@/i18n';

export default function ProjectGrid() {
    const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.05 });
    const { t, translations } = useTranslation('home');

    return (
        <>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
                <div className="flex-1">
                    <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4">
                        <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                        <span className="text-amber-500 text-sm font-medium">{t('projects.badge')}</span>
                    </div>
                    <h2
                        className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
                        dangerouslySetInnerHTML={{
                            __html: t('projects.title')
                                .replace('<gradient>', '<span class="gradient-text">')
                                .replace('</gradient>', '</span>')
                        }}
                    />
                    <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl">
                        {t('projects.description')}
                    </p>
                </div>

                <div className="flex-shrink-0">
                    <button className="flex items-center gap-2 bg-transparent border-2 border-amber-500 text-amber-500 px-6 py-3 rounded-lg font-semibold hover:bg-amber-500 hover:text-slate-950 transition-all duration-300 group">
                        <span>{t('projects.cta')}</span>
                        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-300" />
                    </button>
                </div>
            </div>

            <div
                ref={ref as React.RefObject<HTMLDivElement>}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {translations.projects?.items?.map((project: any, index: number) => (
                    <div
                        key={index}
                        className={`group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-white/10 hover:border-amber-500/50 transition-all duration-300 ${shouldAnimate ? 'stagger-item' : 'animate-hidden'}`}
                    >
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <Image
                                src={`/img/project/img${index + 1}.webp`}
                                alt={`${project.title} - ${t('projects.badge')}`}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                loading={index === 0 ? 'eager' : 'lazy'}
                                quality={85}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent"></div>
                            <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-300"></div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-6">
                            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 text-right">
                                {project.title}
                            </h3>
                            <p className="text-gray-400 text-sm mb-4 text-right">
                                {project.category}
                            </p>

                            <div className="flex items-center justify-end gap-2 text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-sm font-semibold">{t('projects.viewDetails')}</span>
                                <FaArrowLeft className="text-sm group-hover:-translate-x-1 transition-transform duration-300" />
                            </div>
                        </div>

                        <div className="absolute top-4 right-4 bg-amber-500/90 backdrop-blur-sm px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-slate-950 text-xs font-bold">{t('projects.badge_featured')}</span>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
