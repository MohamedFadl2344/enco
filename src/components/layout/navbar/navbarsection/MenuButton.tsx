"use client";

import React from 'react';

interface MenuButtonProps {
    isOpen: boolean;
    onClick: () => void;
}

export default function MenuButton({ isOpen, onClick }: MenuButtonProps) {
    return (
        <button
            onClick={onClick}
            className="lg:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center z-50"
            aria-label="Toggle menu"
        >
            <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''
                    }`}
            />
            <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''
                    }`}
            />
            <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''
                    }`}
            />
        </button>
    );
}
