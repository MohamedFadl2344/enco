"use client";

import React from 'react';

const stats = [
    { number: '98%', label: 'رضا العملاء' },
    { number: '50+', label: 'مشروع منجز' },
    { number: '15+', label: 'سنة خبرة' },
    { number: '150+', label: 'عميل سعيد' },
];

export default function HeroStats() {
    return (
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
                <div
                    key={index}
                    className="text-center p-4 md:p-6"
                >
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                        {stat.number}
                    </h3>
                    <p className="text-gray-400 text-sm md:text-base">{stat.label}</p>
                </div>
            ))}
        </div>
    );
}
