"use client";

import React from 'react';
import { FaHome, FaCog, FaBriefcase, FaBlog, FaInfoCircle } from 'react-icons/fa';
import { useTranslation } from '@/i18n';

interface NavLinksProps {
    className?: string;
    onClick?: () => void;
}

export default function NavLinks({ className = "", onClick }: NavLinksProps) {
    const { t, translations } = useTranslation('home');

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            onClick?.();
        }
    };

    const icons = [FaHome, FaCog, FaBriefcase, FaBlog, FaInfoCircle];

    return (
        <nav className={className}>
            <ul className="flex flex-col lg:flex-row items-stretch lg:items-center lg:justify-center gap-2 lg:gap-8 xl:gap-10">
                {translations.navbar?.links?.map((link: any, index: number) => {
                    const Icon = icons[index];
                    return (
                        <li key={link.href} className="w-full lg:w-auto">
                            <a
                                href={link.href}
                                onClick={(e) => handleClick(e, link.href)}
                                className="flex lg:inline-flex items-center gap-3 lg:gap-0 text-gray-300 hover:text-white hover:bg-white/5 lg:hover:bg-transparent transition-all duration-200 text-sm font-medium px-4 py-3 lg:p-0 rounded-lg lg:rounded-none group"
                            >
                                <div className="w-10 h-10 lg:hidden bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                                    <Icon className="text-amber-500 text-base" />
                                </div>

                                <span className="flex-1 lg:flex-none">{link.label}</span>

                                <div className="w-1.5 h-1.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity lg:hidden"></div>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
