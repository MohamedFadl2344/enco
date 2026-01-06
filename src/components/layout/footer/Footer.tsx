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
        <footer className="bg-slate-950 border-t border-white/10 py-12 md:py-16">
            <div className="container-custom">
                {/* Logo and Social Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
                    <div className="lg:col-span-2 text-center md:text-right">
                        <div className="flex items-center gap-3 mb-4 md:mb-6 justify-center md:justify-start">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl md:text-2xl">B</span>
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-white font-bold text-lg md:text-xl">{t('navbar.logo.name')}</span>
                                <span className="text-gray-400 text-xs md:text-sm">{t('navbar.logo.subtitle')}</span>
                            </div>
                        </div>
                        <p className="text-gray-400 leading-relaxed mb-4 md:mb-6 max-w-md mx-auto md:mx-0 text-sm md:text-base">
                            {t('footer.description')}
                        </p>
                        <div className="flex items-center gap-3 md:gap-4 justify-center md:justify-start">
                            <a href="#" className="w-9 h-9 md:w-10 md:h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="Facebook">
                                <FaFacebook className="text-base md:text-lg" />
                            </a>
                            <a href="#" className="w-9 h-9 md:w-10 md:h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="Twitter">
                                <FaTwitter className="text-base md:text-lg" />
                            </a>
                            <a href="#" className="w-9 h-9 md:w-10 md:h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="Instagram">
                                <FaInstagram className="text-base md:text-lg" />
                            </a>
                            <a href="#" className="w-9 h-9 md:w-10 md:h-10 bg-slate-900/50 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500/50 transition-all duration-200" aria-label="LinkedIn">
                                <FaLinkedin className="text-base md:text-lg" />
                            </a>
                        </div>
                    </div>

                    <FooterLinks />
                </div>

                {/* Newsletter Section */}
                <div className="mb-8 md:mb-12">
                    <FooterNewsletter />
                </div>

                {/* Bottom Section */}
                <FooterBottom />
            </div>
        </footer>
    );
}
