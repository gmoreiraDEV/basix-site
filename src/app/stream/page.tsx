import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clapperboard, GraduationCap, Heart, Landmark, Users } from "lucide-react";
import { PRODUCT_BOOKING_URL } from "@/lib/contact-links";
import BasixLogoFull from "@/components/basix-logo-full";
import { LeadCapture } from "@/components/lead-capture";

export const metadata: Metadata = {
  title: "Basix Stream | Sua própria plataforma de streaming",
  description: "Construa sua própria plataforma de streaming com uma experiência digital alinhada à sua marca, ao seu conteúdo e ao seu modelo de negócio.",
  alternates: { canonical: "https://basix-site-production.up.railway.app/stream" },
  openGraph: {
    title: "Basix Stream | Sua própria plataforma de streaming",
    description: "Uma plataforma de streaming pensada para a sua marca, seu conteúdo e seu público.",
    url: "https://basix-site-production.up.railway.app/stream",
    siteName: "Basix Digital",
    locale: "pt_BR",
    type: "website",
  },
};

const audiences = [
  { label: "Produtores de conteúdo", icon: Clapperboard },
  { label: "Marcas de entretenimento", icon: Heart },
  { label: "Organizações religiosas", icon: Landmark },
  { label: "Plataformas educacionais", icon: GraduationCap },
  { label: "Criadores de conteúdo", icon: Clapperboard },
  { label: "Comunidades por assinatura", icon: Users },
];

export default function BasixStreamPage() {
  return (
    <main className="basix-site product-site min-h-screen">
      <header className="site-header site-header-light">
        <div className="site-header-inner">
          <Link href="/" aria-label="Basix Digital — início" className="brand-link"><BasixLogoFull className="h-8 w-auto text-[var(--basix-ink)]" aria-hidden="true" /></Link>
          <nav className="site-nav" aria-label="Navegação principal">
            <Link href="/#processo">Como trabalhamos</Link><Link href="/#possibilidades">O que criamos</Link>
            <details className="products-menu"><summary>Produtos</summary><div className="products-menu-panel"><Link href="/stream">Basix Stream <ArrowUpRight size={14} /></Link><Link href="/wellness">Basix Wellness <ArrowUpRight size={14} /></Link></div></details>
          </nav>
          <a className="button button-small button-dark" href={PRODUCT_BOOKING_URL} target="_blank" rel="noopener noreferrer">Agendar apresentação <CalendarDays size={15} /></a>
        </div>
      </header>

      <section className="stream-hero">
        <div className="content-wrap stream-hero-grid">
          <div>
            <p className="eyebrow"><span /> Streaming platform</p>
            <h1>Sua audiência.<br /><span>Sua plataforma.</span><br />Suas regras.</h1>
            <p className="stream-lede">Construa sua própria plataforma de streaming com uma experiência digital alinhada à sua marca, ao seu conteúdo e ao seu modelo de negócio.</p>
            <a className="button button-orange" href={PRODUCT_BOOKING_URL} target="_blank" rel="noopener noreferrer">Agendar apresentação <CalendarDays size={17} /></a>
            <p className="stream-status">O Basix Stream está em desenvolvimento. Agende uma apresentação da proposta e explore as possibilidades para o seu projeto.</p>
            <a className="text-link mt-5" href="#go-to-ai">Prefiro enviar uma mensagem <ArrowRight size={16} /></a>
          </div>
          <div className="stream-visual" aria-hidden="true">
            <div className="stream-visual-index">B / STREAM</div>
            <div className="stream-diagram">
              <span className="stream-node stream-node-one" /><span className="stream-node stream-node-two" /><span className="stream-node stream-node-three" />
              <span className="stream-flow stream-flow-one" /><span className="stream-flow stream-flow-two" />
              <span className="stream-core">B</span>
              <span className="stream-diagram-caption">ESTUDO DE EXPERIÊNCIA</span>
            </div>
            <div className="stream-visual-note">Marca <i /> Conteúdo <i /> Audiência</div>
          </div>
        </div>
      </section>

      <section className="stream-value section-pad"><div className="content-wrap stream-value-grid"><p className="eyebrow"><span /> Uma plataforma própria</p><div><h2>Uma experiência digital que pertence à sua marca.</h2><p>Planejamos a construção junto com você, conectando a experiência do público ao conteúdo e ao modelo de negócio que você quer desenvolver.</p></div></div></section>

      <section className="stream-possibilities section-pad"><div className="content-wrap"><p className="eyebrow eyebrow-light"><span /> Possibilidades</p><h2>O formato parte do que você quer oferecer.</h2><div className="stream-possibility-grid"><article><span>01</span><h3>Conteúdo e experiência</h3><p>Organize uma experiência digital alinhada à identidade e à proposta do seu conteúdo.</p></article><article><span>02</span><h3>Distribuição própria</h3><p>Desenhe um canal digital dedicado para aproximar sua programação da audiência.</p></article><article><span>03</span><h3>Modelo de negócio</h3><p>Defina a experiência e a jornada em conjunto, considerando a forma como seu projeto se sustenta.</p></article></div></div></section>

      <section className="stream-audiences section-pad"><div className="content-wrap"><div className="section-heading-row"><div><p className="eyebrow"><span /> Para quem cria</p><h2>Conteúdo com um público próprio.</h2></div><p className="section-intro">A plataforma começa pelo contexto de quem publica e pelas pessoas que quer reunir.</p></div><div className="stream-audience-list">{audiences.map(({label,icon:Icon},index)=><div className="stream-audience" key={label}><span>0{index+1}</span><Icon size={20} strokeWidth={1.6}/><h3>{label}</h3></div>)}</div></div></section>

      <section className="stream-process section-pad"><div className="content-wrap stream-process-grid"><div><p className="eyebrow"><span /> Da ideia ao projeto</p><h2>Desenhada junto. Construída para o seu contexto.</h2></div><div><p>O Basix Stream está em desenvolvimento como produto independente. Cada iniciativa começa com uma conversa para entender o conteúdo, o público, as necessidades e o caminho de implantação.</p><p>A experiência da Basix com projetos de streaming ajuda a orientar essa construção. Projetos de clientes continuam sendo cases próprios, sem se confundir com o Basix Stream.</p><a className="text-link stream-text-link" href={PRODUCT_BOOKING_URL} target="_blank" rel="noopener noreferrer">Agendar conversa sobre meu projeto <ArrowRight size={16}/></a></div></div></section>

      <section className="stream-cta"><div className="content-wrap stream-cta-inner"><div><p className="eyebrow eyebrow-light"><span /> Basix Stream</p><h2>Sua audiência merece uma experiência própria.</h2></div><a className="button button-orange" href={PRODUCT_BOOKING_URL} target="_blank" rel="noopener noreferrer">Agendar apresentação <CalendarDays size={17}/></a></div></section>
      <div className="contact-section"><LeadCapture product="stream" /></div>
      <footer className="site-footer"><div className="content-wrap footer-inner"><Link href="/" aria-label="Basix Digital — início"><BasixLogoFull className="h-8 w-auto text-[var(--basix-paper)]" aria-hidden="true" /></Link><p>Estratégia, produto e tecnologia para ideias que merecem existir.</p><div className="footer-links"><Link href="/stream">Basix Stream</Link><Link href="/wellness">Basix Wellness</Link><Link href="/policy">Privacidade</Link><Link href="/terms">Termos</Link><a href="https://www.instagram.com/basix.digital/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a></div><span className="footer-copy">© {new Date().getFullYear()} Basix Digital</span></div><div className="footer-wordmark" aria-hidden="true">BASIX DIGITAL</div></footer>
    </main>
  );
}
