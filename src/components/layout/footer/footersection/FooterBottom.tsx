"use client";

import React from 'react';
import { useTranslation } from '@/i18n';

export default function FooterBottom() {
    const { t } = useTranslation('home');
    const currentYear = new Date().getFullYear();

    return (
        <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 text-center md:text-right">
                    {t('footer.copyright', { year: currentYear })}
                </p>

                <div className="flex gap-6">
                    <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                        {t('footer.bottom.privacy')}
                    </a>
                    <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                        {t('footer.bottom.terms')}
                    </a>
                </div>
            </div>
        </div>
    );
}
