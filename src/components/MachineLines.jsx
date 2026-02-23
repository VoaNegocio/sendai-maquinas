import React, { useState } from 'react';
import { X, Search } from 'lucide-react';

const MachineCard = ({ title, image, colspan = "md:col-span-1", onClick }) => (
    <div
        onClick={() => onClick({ title, image })}
        className={`group relative overflow-hidden rounded-2xl bg-white shadow-lg border border-slate-100 flex-none snap-center w-[85vw] md:w-auto ${colspan} h-[400px] md:h-auto md:min-h-[300px] flex items-end p-6 hover:shadow-xl transition-all cursor-pointer`}
    >
        <div className="absolute inset-0">
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        <div className="relative z-10 w-full flex justify-between items-end">
            <h3 className="text-2xl font-bold text-white mb-0">{title}</h3>
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Search className="text-white w-5 h-5" />
            </div>
        </div>
    </div>
);

const MachineLines = () => {
    const [selectedMachine, setSelectedMachine] = useState(null);

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-deep-slate mb-4">Linha completa para diferentes etapas da produção</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                        Equipamentos industriais modernos, prontos para alta performance.
                    </p>
                </div>

                {/* Mobile: Horizontal Scroll | Desktop: Grid */}
                <div className="flex md:grid overflow-x-auto md:overflow-visible pb-8 md:pb-0 snap-x snap-mandatory md:grid-cols-3 gap-4 md:gap-6 md:auto-rows-[300px] -mx-4 px-4 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
                    {/* Main Hero Card */}
                    <MachineCard
                        title="SÉRIE COSTURA RETA"
                        image="/imgs/fotos-maquinas/maquina1.webp"
                        colspan="md:col-span-2 md:row-span-2 md:!min-h-[624px]"
                        onClick={setSelectedMachine}
                    />
                    <MachineCard
                        title="SÉRIE OVERLOCK"
                        image="/imgs/fotos-maquinas/maquina2.webp"
                        onClick={setSelectedMachine}
                    />
                    <MachineCard
                        title="SÉRIE INTERLOCK"
                        image="/imgs/fotos-maquinas/maquina3.webp"
                        onClick={setSelectedMachine}
                    />
                    <MachineCard
                        title="SÉRIE GALONEIRA"
                        image="/imgs/fotos-maquinas/maquina4.webp"
                        onClick={setSelectedMachine}
                    />
                    <MachineCard
                        title="SÉRIE AUTOMAÇÃO"
                        image="/imgs/fotos-maquinas/maquina5.webp"
                        colspan="md:col-span-2"
                        onClick={setSelectedMachine}
                    />
                </div>

                <div className="mt-8 md:mt-12 text-center">
                    <a href="https://api.whatsapp.com/send/?phone=551133333021&text=Ol%C3%A1%21+Quero+saber+mais+sobre+o+aluguel+de+m%C3%A1quinas+industriais&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center cta-emerald text-lg px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                        Solicitar modelo ideal para minha produção
                    </a>
                </div>
            </div>

            {/* Modal de Imagem */}
            {selectedMachine && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm transition-opacity" onClick={() => setSelectedMachine(null)}>
                    <div className="relative max-w-5xl w-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-200" onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setSelectedMachine(null)}
                            className="absolute -top-12 right-0 md:-right-12 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-black transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="overflow-hidden rounded-2xl bg-black w-full relative">
                            <img
                                src={selectedMachine.image}
                                alt={selectedMachine.title}
                                className="w-full max-h-[80vh] object-contain"
                            />
                        </div>
                        <h3 className="text-white text-2xl font-bold mt-6 text-center">{selectedMachine.title}</h3>
                    </div>
                </div>
            )}
        </section>
    );
};

export default MachineLines;
