export default function About() {
    return (
        <section id="sobre" className="bg-neutral-100 text-neutral-900 py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Do primeiro contato ao follow-up, o processo fica visível.

                </h2>
                <p className="text-lg md:text-xl text-neutral-700 leading-relaxed">
                    A Basix reúne CRM, automações e painéis para sua equipe acompanhar contatos e vendas. A configuração parte das ferramentas e etapas que sua empresa já usa.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-neutral-200 p-4 rounded-lg">
                        <h3 className="text-xl font-bold mb-2">Basix Lead</h3>
                        <p className="text-neutral-700">Capture, organize e qualifique contatos num CRM.</p>
                    </div>
                    <div className="bg-neutral-200 p-4 rounded-lg">
                        <h3 className="text-xl font-bold mb-2">Basix Flow</h3>
                        <p className="text-neutral-700">Prepare propostas, follow-ups e agendamentos.</p>
                    </div>
                    <div className="bg-neutral-200 p-4 rounded-lg">
                        <h3 className="text-xl font-bold mb-2">Basix Scale</h3>
                        <p className="text-neutral-700">Acompanhe vendas em painéis e retome conversas pelo WhatsApp.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
