"use client";

import React from 'react';
import { useTranslation } from '@/i18n';

const footerLinks = {
    company: {
        titleKey: 'footer.sections.company.title',
        links: [
            { labelKey: 'footer.sections.company.links.about', href: '#about' },
            { labelKey: 'footer.sections.company.links.services', href: '#services' },
            { labelKey: 'footer.sections.company.links.projects', href: '#projects' },
            { labelKey: 'footer.sections.company.links.contact', href: '#contact' },
        ],
    },
    services: {
        titleKey: 'footer.sections.services.title',
        links: [
            { labelKey: 'footer.sections.services.links.architectural', href: '#' },
            { labelKey: 'footer.sections.services.links.civil', href: '#' },
            { labelKey: 'footer.sections.services.links.management', href: '#' },
            { labelKey: 'footer.sections.services.links.consulting', href: '#' },
        ],
    },
};

export default function FooterLinks() {
    const { t } = useTranslation('home');

    return (
        <>
            {Object.values(footerLinks).map((section, index) => (
                <div key={index} className="text-center md:text-right">
                    <h3 className="text-white font-bold text-base md:text-lg mb-3 md:mb-4">{t(section.titleKey)}</h3>
                    <ul className="space-y-2 md:space-y-3">
                        {section.links.map((link, linkIndex) => (
                            <li key={linkIndex}>
                                <a
                                    href={link.href}
                                    className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm md:text-base"
                                >
                                    {t(link.labelKey)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}
