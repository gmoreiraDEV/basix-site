import { Brain, Target, Zap } from "lucide-react";

export function WhyChooseUs() {
    return (
        <section className="py-20 px-4 bg-white/5">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-4xl font-bold text-white text-center mb-16">
                    O que sua equipe passa a <span className="text-[#F244C4]">acompanhar</span>
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-[#F244C4]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Zap className="h-8 w-8 text-[#F244C4]" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-4">Leads e histórico</h3>
                        <p className="text-gray-300">
                            Encontre os dados e conversas de cada oportunidade no CRM.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-[#F244C4]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Target className="h-8 w-8 text-[#F244C4]" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-4">Propostas e follow-ups</h3>
                        <p className="text-gray-300">
                            Veja o que foi enviado e qual contato precisa de retorno.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-[#F244C4]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Brain className="h-8 w-8 text-[#F244C4]" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-4">Visão do comercial</h3>
                        <p className="text-gray-300">
                            Acompanhe oportunidades, etapas e próximos passos em painéis.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
