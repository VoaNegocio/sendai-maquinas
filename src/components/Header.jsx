import React from 'react';

const Header = () => (
    <header className="relative bg-brand-red border-b border-red-700 shadow-sm z-50">
        {/* Navbar / Logo Area */}
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            {/* Logo Inverted for Red Background */}
            <img src="/logo/sendai-logo-horizontal-semfundo.png" alt="Sendai Máquinas" className="h-10 md:h-12 w-auto brightness-0 invert" />

            {/* CTA Button */}
            <div className="hidden md:flex">
                <a
                    href="https://api.whatsapp.com/send/?phone=551133333021&text=Ol%C3%A1%21+Quero+saber+mais+sobre+o+aluguel+de+m%C3%A1quinas+industriais&type=phone_number&app_absent=0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-emerald"
                >
                    Solicitar Orçamento
                </a>
            </div>
        </div>
    </header>
);

export default Header;

