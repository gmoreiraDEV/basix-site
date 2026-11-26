export function HowItWorks() {
    return (
        <section className="py-20 px-4">
            <div className="container mx-auto max-w-4xl">
                <h2 className="text-4xl font-bold text-white text-center mb-16">
                    Como a Basix organiza seu <span className="text-[#F244C4]">comercial</span>
                </h2>
                <div className="space-y-8">
                    <div className="flex items-start gap-6">
                        <div className="w-12 h-12 bg-[#F244C4] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                            1
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-2">Mapeamos o caminho do lead</h3>
                            <p className="text-gray-300">
                                Entendemos de onde chegam os contatos e como a equipe acompanha cada oportunidade.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-6">
                        <div className="w-12 h-12 bg-[#F244C4] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                            2
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-2">Configuramos CRM e automações</h3>
                            <p className="text-gray-300">
                                Organizamos etapas, propostas, lembretes e agendamentos conforme o processo definido com você.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-6">
                        <div className="w-12 h-12 bg-[#F244C4] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                            3
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-2">A equipe acompanha o processo</h3>
                            <p className="text-gray-300">
                                Ajustamos o fluxo com base no uso da equipe e nos contatos que avançam ou ficam parados.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
