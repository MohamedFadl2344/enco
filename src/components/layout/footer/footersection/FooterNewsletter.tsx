"use client";

import React, { useState } from 'react';
import { useTranslation } from '@/i18n';

export default function FooterNewsletter() {
    const { t } = useTranslation('home');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Newsletter subscription:', email);
        setEmail('');
    };

    return (
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20 rounded-2xl p-6 md:p-8 fade-in-up">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3 text-center md:text-right">
                {t('footer.newsletter.title')}
            </h3>
            <p className="text-gray-400 mb-4 md:mb-6 text-sm md:text-base text-center md:text-right">
                {t('footer.newsletter.description')}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('footer.newsletter.placeholder')}
                    className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500 transition-colors text-sm md:text-base"
                    required
                />
                <button
                    type="submit"
                    className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 hover:scale-105 text-sm md:text-base"
                >
                    {t('footer.newsletter.button')}
                </button>
            </form>
        </div>
    );
}
