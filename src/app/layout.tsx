import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "أفق الهندسية - شركة استشارات هندسية متخصصة | حلول هندسية مبتكرة",
    description: "شركة أفق الهندسية للاستشارات الهندسية - نقدم حلول هندسية مبتكرة ومتكاملة في التصميم المعماري، الهندسة المدنية، والاستشارات الهندسية. خبرة 15+ سنة في تنفيذ المشاريع الهندسية بأعلى معايير الجودة.",
    keywords: [
        "شركة هندسية",
        "استشارات هندسية",
        "تصميم معماري",
        "هندسة مدنية",
        "إدارة مشاريع",
        "حلول هندسية",
        "مكتب هندسي",
        "أفق الهندسية",
        "استشارات هندسية السعودية",
        "شركة هندسة الرياض"
    ],
    authors: [{ name: "أفق الهندسية للاستشارات الهندسية" }],
    creator: "أفق الهندسية",
    publisher: "أفق الهندسية",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'ar_SA',
        url: 'https://afaq-engineering.com',
        title: 'أفق الهندسية - شركة استشارات هندسية متخصصة',
        description: 'نقدم حلول هندسية مبتكرة ومتكاملة في التصميم المعماري والهندسة المدنية مع خبرة تزيد عن 15 سنة',
        siteName: 'أفق الهندسية',
        images: [
            {
                url: '/img/hero/hero_img.webp',
                width: 1200,
                height: 630,
                alt: 'أفق الهندسية - شركة استشارات هندسية',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'أفق الهندسية - شركة استشارات هندسية متخصصة',
        description: 'حلول هندسية مبتكرة ومتكاملة | خبرة 15+ سنة',
        images: ['/img/hero/hero_img.webp'],
    },
    alternates: {
        canonical: 'https://afaq-engineering.com',
        languages: {
            'ar-SA': 'https://afaq-engineering.com',
            'en-US': 'https://afaq-engineering.com/en',
        },
    },
    verification: {
        google: 'google-site-verification-code',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ar" dir="rtl" suppressHydrationWarning>
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
