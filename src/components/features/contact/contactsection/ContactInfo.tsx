"use client";

import React from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';
import { useTranslation } from '@/i18n';

export default function ContactInfo() {
    const { t } = useTranslation('home');

    return (
        <>
            <div className="text-center lg:text-right max-w-3xl mx-auto lg:mx-0 mb-12 lg:mb-0">
                <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-2 mb-4 fade-in-down">
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    <span className="text-amber-500 text-sm font-medium">{t('contact.badge')}</span>
                </div>
                <h2
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 fade-in-up"
                    style={{ animationDelay: '0.1s' }}
                    dangerouslySetInnerHTML={{
                        __html: t('contact.title')
                            .replace('<gradient>', '<span class="gradient-text">')
                            .replace('</gradient>', '</span>')
                    }}
                />
                <p className="text-gray-400 leading-relaxed mb-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
                    {t('contact.description')}
                </p>

                <div className="space-y-4">
                    <div className="group bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-200 fade-in-up" style={{ animationDelay: '0.3s' }}>
                        <div className="flex items-center gap-4 justify-end">
                            <div className="text-right">
                                <p className="text-gray-400 text-sm mb-1">{t('contact.info.email.label')}</p>
                                <a href={`mailto:${t('contact.info.email.value')}`} className="text-white font-semibold hover:text-amber-500 transition-colors">
                                    {t('contact.info.email.value')}
                                </a>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                                <FaEnvelope className="text-amber-500 text-xl" />
                            </div>
                        </div>
                    </div>

                    <div className="group bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-amber-500/50 transition-all duration-200 fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <div className="flex items-center gap-4 justify-end">
                            <div className="text-right">
                                <p className="text-gray-400 text-sm mb-1">{t('contact.info.phone.label')}</p>
                                <a href={`tel:${t('contact.info.phone.value')}`} className="text-white font-semibold hover:text-amber-500 transition-colors" dir="ltr">
                                    {t('contact.info.phone.value')}
                                </a>
                            </div>
                            <div className="w-12 h-12 bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                                <FaPhone className="text-amber-500 text-xl" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl overflow-hidden border border-white/10 h-64 grayscale hover:grayscale-0 transition-all duration-300 mt-6 scale-in" style={{ animationDelay: '0.5s' }}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.9!2d46.7!3d24.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzAwLjAiTiA0NsKwNDInMDAuMCJF!5e0!3m2!1sen!2ssa!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </>
    );
}
