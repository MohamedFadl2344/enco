"use client";

import React, { useState } from 'react';
import { useTranslation } from '@/i18n';

export default function ContactForm() {
    const { t, translations } = useTranslation('home');
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        serviceType: '',
        projectDetails: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <label htmlFor="name" className="block text-white text-sm font-medium mb-2 text-right">
                        {t('contact.form.name.label')}
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t('contact.form.name.placeholder')}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors duration-200 text-right"
                        required
                    />
                </div>

                <div className="fade-in-up" style={{ animationDelay: '0.15s' }}>
                    <label htmlFor="phone" className="block text-white text-sm font-medium mb-2 text-right">
                        {t('contact.form.phone.label')}
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t('contact.form.phone.placeholder')}
                        className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors duration-200 text-right"
                        required
                    />
                </div>
            </div>

            <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
                <label htmlFor="email" className="block text-white text-sm font-medium mb-2 text-right">
                    {t('contact.form.email.label')}
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('contact.form.email.placeholder')}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors duration-200 text-right"
                    required
                />
            </div>

            <div className="fade-in-up" style={{ animationDelay: '0.25s' }}>
                <label htmlFor="serviceType" className="block text-white text-sm font-medium mb-2 text-right">
                    {t('contact.form.serviceType.label')}
                </label>
                <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors duration-200 text-right appearance-none cursor-pointer"
                    required
                >
                    <option value="" disabled>{t('contact.form.serviceType.placeholder')}</option>
                    {translations.contact?.form?.serviceType?.options?.map((option: string, index: number) => (
                        <option key={index} value={option}>{option}</option>
                    ))}
                </select>
            </div>

            <div className="fade-in-up" style={{ animationDelay: '0.3s' }}>
                <label htmlFor="projectDetails" className="block text-white text-sm font-medium mb-2 text-right">
                    {t('contact.form.projectDetails.label')}
                </label>
                <textarea
                    id="projectDetails"
                    name="projectDetails"
                    value={formData.projectDetails}
                    onChange={handleChange}
                    placeholder={t('contact.form.projectDetails.placeholder')}
                    rows={5}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors duration-200 resize-none text-right"
                    required
                />
            </div>

            <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 py-4 rounded-lg font-bold text-lg hover:from-amber-400 hover:to-amber-500 transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:scale-105 scale-in"
                style={{ animationDelay: '0.35s' }}
            >
                {t('contact.form.submit')}
            </button>
        </form>
    );
}
