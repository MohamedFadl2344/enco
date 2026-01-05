"use client";

import React from 'react';
import ServiceGrid from './servicesection/ServiceGrid';

export default function Services() {
    return (
        <section id="services" className="py-20 md:py-28 bg-slate-950 relative overflow-hidden">
            <div className="absolute top-20 right-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-amber-600/5 rounded-full blur-3xl"></div>

            <div className="container-custom relative z-10">
                <ServiceGrid />
            </div>
        </section>
    );
}
