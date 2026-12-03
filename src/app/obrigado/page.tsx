"use client";

import { WhatsAppIcon } from "@/components/whatsapp-icon";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEffect } from "react";

import BasixLogoFull from "@/components/basix-logo-full";

const confettiPieces = [
  ["8%", "0ms", "-24deg", "orange"],
  ["16%", "90ms", "38deg", "paper"],
  ["25%", "180ms", "-52deg", "line"],
  ["34%", "40ms", "18deg", "orange"],
  ["43%", "220ms", "62deg", "paper"],
  ["53%", "120ms", "-35deg", "line"],
  ["63%", "260ms", "44deg", "orange"],
  ["73%", "70ms", "-62deg", "paper"],
  ["83%", "190ms", "28deg", "orange"],
  ["92%", "30ms", "-18deg", "line"],
  ["12%", "300ms", "55deg", "line"],
  ["29%", "340ms", "-40deg", "paper"],
  ["48%", "310ms", "24deg", "orange"],
  ["68%", "380ms", "-48deg", "line"],
  ["88%", "330ms", "36deg", "paper"],
] as const;

export default function ObrigadoPage() {
  useEffect(() => {
    if (typeof window.gtag !== "function") return;

    const key = "basix_lead_conversion_fired";
    if (sessionStorage.getItem(key) === "1") return;
    sessionStorage.setItem(key, "1");

    window.gtag("event", "generate_lead", {
      method: "form",
      value: 1,
      currency: "BRL",
      event_id: window.crypto?.randomUUID?.() ?? String(Date.now()),
    });

    window.gtag("event", "ads_conversion_Enviar_formul_rio_de_le_1", {
      value: 1,
      currency: "BRL",
    });
  }, []);

  return (
    <main className="thank-you-page">
      <header className="thank-you-header">
        <div className="thank-you-header-inner">
          <Link href="/" aria-label="Basix Digital — início">
            <BasixLogoFull className="h-9 w-auto text-[var(--basix-paper)]" aria-hidden="true" />
          </Link>
          <Link href="/#processo" className="button button-small button-header-ink">
            Como trabalhamos <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <section className="thank-you-content" aria-labelledby="thank-you-title">
        <div className="thank-you-confetti" aria-hidden="true">
          {confettiPieces.map(([left, delay, rotation, tone], index) => (
            <span
              key={`${left}-${index}`}
              className={`thank-you-confetti-piece is-${tone}`}
              style={{ left, animationDelay: delay, rotate: rotation }}
            />
          ))}
        </div>

        <div className="thank-you-card">
          <div className="thank-you-check" aria-hidden="true"><Check size={28} strokeWidth={2.4} /></div>
          <p className="eyebrow"><span /> Mensagem recebida</p>
          <h1 id="thank-you-title">Toda boa ideia começa com uma conversa.</h1>
          <p className="thank-you-description">
            Obrigado por compartilhar seu projeto com a Basix. Seus dados foram recebidos; nossa equipe vai analisar as informações e entrar em contato pelo canal que você indicou.
          </p>

          <div className="thank-you-next-step">
            <span className="thank-you-step-index">PRÓXIMO PASSO</span>
            <p>Vamos entender o contexto, explorar possibilidades e desenhar juntos o caminho para tirar sua ideia do papel.</p>
          </div>

          <div className="thank-you-actions">
            <Link href="/" className="button button-orange">
              Voltar para a Basix <ArrowRight size={17} />
            </Link>
            <a href="https://wa.me/5511991359596" target="_blank" rel="noreferrer" className="button thank-you-whatsapp">
              <WhatsAppIcon size={17} /> Falar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer thank-you-footer">
        <div className="content-wrap footer-inner">
          <Link href="/" aria-label="Basix Digital — início">
            <BasixLogoFull className="h-8 w-auto text-[var(--basix-paper)]" aria-hidden="true" />
          </Link>
          <p>Estratégia, produto e tecnologia para ideias que merecem existir.</p>
          <div className="footer-links">
            <Link href="/stream">Basix Stream</Link>
            <Link href="/wellness">Basix Wellness</Link>
            <Link href="/policy">Privacidade</Link>
            <Link href="/terms">Termos</Link>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Basix Digital</span>
        </div>
        <div className="footer-wordmark" aria-hidden="true">BASIX DIGITAL</div>
      </footer>
    </main>
  );
}
