"use client";

import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import FooterNewsletter from './footersection/FooterNewsletter';
import FooterLinks from './footersection/FooterLinks';
import FooterBottom from './footersection/FooterBottom';
import { useTranslation } from '@/i18n';

export default function Footer() {
    const { t } = useTranslation('home');

    return (
        <footer className="bg-slate-950 border-t border-white/10 py-16">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-2xl">B</span>
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-white font-bold text-xl">{t('navbar.logo.name')}</span>
                                <span className="text-gray-400 text-sm">{t('navbar.logo.subtitle')}</span>
                            </div>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                            {t('footer.description')}
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="Facebook">
                                <FaFacebook className="text-lg" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="Twitter">
                                <FaTwitter className="text-lg" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="Instagram">
                                <FaInstagram className="text-lg" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="LinkedIn">
                                <FaLinkedin className="text-lg" />
                            </a>
                        </div>
                    </div>

                    <FooterLinks />
                </div>

                <div className="mb-12">
                    <FooterNewsletter />
                </div>

                <FooterBottom />
            </div>
        </footer>
    );
}
