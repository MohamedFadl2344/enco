"use client";

import React from 'react';
import Navbar from '../components/layout/navbar/Navbar';
import Hero from '../components/features/hero/Hero';
import About from '../components/features/about/About';
import Services from '../components/features/services/Services';
import Project from '../components/features/projects/Project';
import Fqa from '../components/features/faqs/Fqa';
import Contact from '../components/features/contact/Contact';
import Footer from '../components/layout/footer/Footer';

export default function Home() {
    return (
        <main className="min-h-screen">
            {/* Navigation */}
            <Navbar />

            {/* Hero Section */}
            <Hero />

            {/* About Section */}
            <About />

            {/* Services Section */}
            <Services />

            {/* Projects Section */}
            <Project />

            {/* FAQ Section */}
            <Fqa />

            {/* Contact Section */}
            <Contact />

            {/* Footer */}
            <Footer />
        </main>
    );
}
