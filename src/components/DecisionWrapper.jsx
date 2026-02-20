import React from 'react';

const DecisionWrapper = ({ children }) => {
    return (
        <main className="w-full mx-auto antialiased bg-slate-50 text-deep-slate font-sans selection:bg-brand-red selection:text-white">
            {children}
        </main>
    );
};

export default DecisionWrapper;
