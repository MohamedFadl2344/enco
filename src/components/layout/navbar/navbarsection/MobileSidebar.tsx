"use client";

import React from 'react';
import { FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import NavLinks from './NavLinks';
import LanguageToggle from './LanguageToggle';
import { useTranslation } from '@/i18n';

interface MobileSidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
    const { t } = useTranslation('home');

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
                        onClick={onClose}
                    />

                    {/* Sidebar */}
                    <motion.aside
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed top-0 right-0 h-screen w-80 max-w-[85vw] bg-slate-950/98 backdrop-blur-md border-l border-white/10 z-50 lg:hidden shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">B</span>
                                </div>
                                <div className="flex flex-col leading-tight">
                                    <span className="text-white font-bold text-base">{t('navbar.logo.name')}</span>
                                    <span className="text-gray-400 text-xs">{t('navbar.logo.subtitle')}</span>
                                </div>
                            </div>

                            <button
                                onClick={onClose}
                                className="w-10 h-10 flex items-center justify-center text-white hover:text-amber-500 transition-colors rounded-lg hover:bg-white/5"
                                aria-label="إغلاق القائمة"
                            >
                                <FaTimes className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Navigation Links - Scrollable with custom scrollbar */}
                        <div className="overflow-y-auto py-4 px-6 custom-scrollbar" style={{ maxHeight: 'calc(100vh - 260px)' }}>
                            <NavLinks onClick={onClose} />
                        </div>

                        {/* Bottom Section - Compact & Clean */}
                        <div className="p-4 space-y-3 border-t border-white/10 bg-slate-900/60">
                            {/* Language Toggle - Compact */}
                            <div className="flex items-center justify-between bg-slate-800/40 border border-white/5 rounded-lg p-3 hover:border-amber-500/30 transition-colors">
                                <span className="text-gray-400 text-xs">اللغة</span>
                                <LanguageToggle />
                            </div>

                            {/* CTA Button */}
                            <button className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-5 py-3.5 rounded-lg font-bold hover:from-amber-400 hover:to-amber-500 transition-all duration-200 shadow-lg hover:shadow-amber-500/20 text-sm">
                                {t('navbar.cta')}
                            </button>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
