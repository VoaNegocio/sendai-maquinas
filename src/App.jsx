import React from 'react';
import DecisionWrapper from './components/DecisionWrapper';
import Header from './components/Header';
import Hero from './components/Hero';
import Comparison from './components/Comparison';
import MachineLines from './components/MachineLines';
import Productivity from './components/Productivity';
import FlexibleModel from './components/FlexibleModel';
import Plans from './components/Plans';
import SimpleProcess from './components/SimpleProcess';
import FinalCTA from './components/FinalCTA';

function App() {
  return (
    <DecisionWrapper>
      <Header />
      <Hero />
      <Comparison />
      <MachineLines />
      <Productivity />
      <FlexibleModel />
      <Plans />
      <SimpleProcess />
      <FinalCTA />

      {/* Simple Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm">© 2026 Sendai Máquinas. Todos os direitos reservados.</p>
          <div className="mt-4 flex justify-center gap-6 text-xs">
            <span className="cursor-pointer hover:text-white transition-colors">Termos de Uso</span>
            <span className="cursor-pointer hover:text-white transition-colors">Política de Privacidade</span>
          </div>
        </div>
      </footer>
    </DecisionWrapper>
  );
}

export default App;
