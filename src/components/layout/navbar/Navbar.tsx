"use client";

import React, { useState, useEffect } from 'react';
import Logo from './navbarsection/Logo';
import NavLinks from './navbarsection/NavLinks';
import LanguageToggle from './navbarsection/LanguageToggle';
import MenuButton from './navbarsection/MenuButton';
import MobileSidebar from './navbarsection/MobileSidebar';
import { useTranslation } from '@/i18n';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { t } = useTranslation('home');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
                        ? 'bg-slate-950/95 backdrop-blur-md shadow-lg'
                        : 'bg-slate-950/80 backdrop-blur-sm'
                    }`}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between h-16 md:h-18">
                        <Logo />

                        <NavLinks className="hidden lg:block flex-1 mx-8" />

                        <div className="flex items-center gap-3">
                            <div className="hidden lg:block">
                                <LanguageToggle />
                            </div>

                            <button className="hidden lg:block bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-5 py-2.5 rounded-lg text-sm font-bold hover:from-amber-400 hover:to-amber-500 transition-all duration-200 shadow-lg hover:shadow-amber-500/30">
                                {t('navbar.cta')}
                            </button>

                            <MenuButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
                        </div>
                    </div>
                </div>
            </header>

            <MobileSidebar isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
