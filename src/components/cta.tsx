import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTA() {
    return (
        <section id="cta" className="bg-neutral-100 text-neutral-900 py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-10">
                    Vamos organizar seu processo comercial?
                </h2>
                <p>Conte como sua equipe acompanha leads, propostas e follow-ups. A gente conversa sobre o que faz sentido organizar primeiro.</p>
                <div className="mt-6 flex justify-center gap-4">
                    <Button asChild>
                        <Link href="/insider">Conhecer a Basix</Link>
                    </Button>
                    <Button asChild variant="outline">
                        <Link href="#contato">Falar sobre meu processo</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
