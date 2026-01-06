"use client";

import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { useScrollAnimation } from '@/hooks';
import { useTranslation } from '@/i18n';

export default function FaqAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const { ref, shouldAnimate } = useScrollAnimation({ threshold: 0.05 });
    const { t, translations } = useTranslation('home');

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <>
            <div className="text-center max-w-3xl mx-auto mb-16 fade-in-up">
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    <span className="text-amber-500 text-sm font-medium">{t('faq.badge')}</span>
                </div>
                <h2
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
                    dangerouslySetInnerHTML={{
                        __html: t('faq.title')
                            .replace('<gradient>', '<span class="gradient-text">')
                            .replace('</gradient>', '</span>')
                    }}
                />
                <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                    {t('faq.description')}
                </p>
            </div>

            <div
                ref={ref as React.RefObject<HTMLDivElement>}
                className="max-w-4xl mx-auto space-y-4 mb-16"
            >
                {translations.faq?.items?.map((faq: any, index: number) => (
                    <div
                        key={index}
                        className={`bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-amber-500/50 transition-all duration-300 ${shouldAnimate ? 'stagger-item' : 'animate-hidden'}`}
                    >
                        <button
                            onClick={() => toggleFaq(index)}
                            className="w-full flex items-center justify-between gap-4 p-6 text-right hover:bg-white/5 transition-colors duration-200"
                            aria-expanded={openIndex === index}
                            aria-controls={`faq-answer-${index}`}
                        >
                            <h3 className="text-base md:text-lg font-semibold text-white flex-1 text-right">
                                {faq.question}
                            </h3>
                            <FaChevronDown
                                className={`w-5 h-5 text-amber-500 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''
                                    }`}
                            />
                        </button>
                        <div
                            id={`faq-answer-${index}`}
                            style={{
                                maxHeight: openIndex === index ? '1000px' : '0',
                                opacity: openIndex === index ? 1 : 0,
                                transition: 'max-height 0.5s ease-in-out, opacity 0.5s ease-in-out'
                            }}
                            className="overflow-hidden"
                        >
                            <p className="px-6 pb-6 text-gray-400 leading-relaxed text-sm md:text-base text-right">
                                {faq.answer}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center fade-in-up" style={{ animationDelay: '0.3s' }}>
                <p className="text-gray-400 mb-6">
                    {t('faq.cta.text')}
                </p>
                <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-8 py-4 rounded-lg text-base font-bold hover:from-amber-400 hover:to-amber-500 transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:scale-105">
                    {t('faq.cta.button')}
                </button>
            </div>
        </>
    );
}
