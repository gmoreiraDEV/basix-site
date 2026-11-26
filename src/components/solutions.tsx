import { Target, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";


export function Solutions() {
    return (
        <section className="py-20 px-4">
            <div className="container mx-auto max-w-6xl">
                <h2 className="text-4xl font-bold text-white text-center mb-16">
                    Um processo comercial <span className="text-[#F244C4]">mais organizado</span>
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="bg-white/5 border-[#F244C4]/30 backdrop-blur-sm">
                        <CardHeader>
                            <div className="w-12 h-12 bg-[#F244C4]/20 rounded-lg flex items-center justify-center mb-4">
                                <Target className="h-6 w-6 text-[#F244C4]" />
                            </div>
                            <CardTitle className="text-2xl text-white">Basix Lead</CardTitle>
                            <CardDescription className="text-gray-300 text-lg">
                                CRM para reunir e acompanhar seus contatos
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-gray-300">
                            <p>
                                Capture, organize e qualifique leads num só lugar. Sua equipe vê quem está em atendimento e qual é o próximo passo.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="bg-white/5 border-[#F244C4]/30 backdrop-blur-sm">
                        <CardHeader>
                            <div className="w-12 h-12 bg-[#F244C4]/20 rounded-lg flex items-center justify-center mb-4">
                                <Users className="h-6 w-6 text-[#F244C4]" />
                            </div>
                            <CardTitle className="text-2xl text-white">Basix Flow e Basix Scale</CardTitle>
                            <CardDescription className="text-gray-300 text-lg">
                                Acompanhamento do follow-up e da rotina de vendas
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="text-gray-300">
                            <p>
                                Automatize propostas, follow-ups e agendamentos. Acompanhe o comercial em painéis e retome conversas pelo WhatsApp.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
