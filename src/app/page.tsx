import { WhatsAppIcon } from "@/components/whatsapp-icon";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Clapperboard,
  Code2,
  Compass,
  Layers3,
  Sparkles,
} from "lucide-react";
import { BASIX_WHATSAPP_URL } from "@/lib/contact-links";
import BasixLogoFull from "@/components/basix-logo-full";
import { JourneyAnimation } from "@/components/journey-animation";
import { LeadCapture } from "@/components/lead-capture";
import { ScrollReveal } from "@/components/scroll-reveal";

const processSteps = [
  {
    number: "01",
    title: "Entender a oportunidade",
    detail: "Quem vai usar? O que precisa mudar para essa ideia fazer sentido?",
    icon: Compass,
  },
  {
    number: "02",
    title: "Desenhar o produto",
    detail: "Definimos experiência, escopo e caminho técnico antes de construir.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Construir junto",
    detail: "Desenvolvemos, testamos e ajustamos com quem conhece o projeto.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Lançar e evoluir",
    detail: "Colocamos no mundo e seguimos melhorando com o uso real.",
    icon: ArrowUpRight,
  },
];

const capabilities = [
  {
    number: "01",
    title: "Plataformas de conteúdo",
    detail: "Streaming e experiências digitais para aproximar criadores do próprio público.",
    icon: Clapperboard,
  },
  {
    number: "02",
    title: "Software sob medida",
    detail: "Produtos e ferramentas desenhados para o trabalho que você quer fazer.",
    icon: Blocks,
  },
  {
    number: "03",
    title: "IA aplicada",
    detail: "Agentes e integrações que ampliam o produto e tornam processos mais capazes.",
    icon: Sparkles,
  },
];

const products = [
  {
    number: "01",
    name: "Basix Stream",
    headline: "Sua audiência. Sua plataforma. Suas regras.",
    description: "Tecnologia para plataformas próprias de streaming, distribuição de conteúdo e experiências digitais personalizadas.",
    href: "/stream",
    label: "Conhecer Basix Stream",
    category: "STREAMING PLATFORM",
  },
  {
    number: "02",
    name: "Basix Wellness",
    headline: "Mais tempo para cuidar. Menos tempo para administrar.",
    description: "Uma plataforma que conecta gestão, automação e inteligência artificial para negócios de saúde e bem-estar.",
    href: "/wellness",
    label: "Conhecer Basix Wellness",
    category: "SAÚDE E BEM-ESTAR",
  },
];

const clientLogos = [
  { name: "Clari e Lari", href: "https://clarielari.show", logo: "https://api.clarielari.show/api/media/media_996d7086945c4554", id: "clari-lari" },
  { name: "Dr. Franklim Gonçalves", href: "https://drfranklimgoncalves.com.br/", logo: "/assets/img/clients/dr-frank.webp", id: "dr-frank" },
  { name: "Cluny Gestão", href: "https://clunygestao.com.br/", logo: "/assets/img/clients/cluny.svg", id: "cluny" },
  { name: "Casa Lima", href: "https://casalima.store", logo: "/assets/img/clients/casa-lima.png", id: "casa-lima" },
  { name: "Carreirama", href: "https://carreirama.com", logo: "/assets/img/clients/carreirama.png", id: "carreirama" },
  { name: "Rebeca Lima", href: "https://rebecalimanutri.com.br", logo: "/assets/img/clients/rebeca-lima.png", id: "rebeca-lima" },
];

export default function BasixDigitalLanding() {
  return (
    <main className="basix-site min-h-screen overflow-x-clip">
      <header className="site-header site-header-ink">
        <div className="site-header-inner">
          <a href="#inicio" aria-label="Basix Digital — início" className="brand-link">
            <BasixLogoFull className="h-9 w-auto text-[var(--basix-paper)]" aria-hidden="true" />
          </a>
          <nav aria-label="Navegação principal" className="site-nav">
            <a href="#processo">Como trabalhamos</a>
            <a href="#possibilidades">O que criamos</a>
            <a href="/wellness">Wellness</a>
            <a href="#projeto">Cases</a>
            <details className="products-menu">
              <summary>Produtos</summary>
              <div className="products-menu-panel">
                <a href="/stream">Basix Stream <ArrowUpRight size={14} /></a>
                <a href="/wellness">Basix Wellness <ArrowUpRight size={14} /></a>
              </div>
            </details>
          </nav>
          <a className="button button-small button-header-ink" href={BASIX_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Falar pelo WhatsApp <WhatsAppIcon size={15} />
          </a>
        </div>
      </header>

      <section id="inicio" className="hero-section" data-hero-theme="ink">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> Estratégia, produto e engenharia</p>
            <h1 className="hero-title">
              Sua ideia merece virar <span>um produto de verdade.</span>
            </h1>
            <p className="hero-description">
              A Basix constrói ao lado de quem cria: da primeira conversa à plataforma no ar, com
              estratégia e tecnologia pensadas para o projeto.
            </p>
            <div className="hero-actions">
              <a className="button button-orange" href={BASIX_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Vamos conversar pelo WhatsApp <WhatsAppIcon size={17} />
              </a>
              <a className="text-link" href="#go-to-ai">
                Prefiro enviar uma mensagem <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <JourneyAnimation />
        </div>
        <a className="hero-scroll" href="#processo" aria-label="Continue para conhecer o processo">
          <span>Role para conhecer o processo</span><ArrowDown size={15} />
        </a>
      </section>

      <section id="processo" className="process-section section-pad">
        <div className="content-wrap">
          <ScrollReveal className="section-heading-row">
            <div>
              <p className="eyebrow"><span /> Como trabalhamos</p>
              <h2>Antes do código,<br />vem a conversa certa.</h2>
            </div>
            <p className="section-intro">
              A gente senta junto com você para entender a ideia, escolher o que construir primeiro e
              desenhar um caminho possível até o lançamento.
            </p>
          </ScrollReveal>

          <div className="process-list">
            {processSteps.map(({ number, title, detail, icon: Icon }, index) => (
              <ScrollReveal className="process-item" delay={index * 55} key={number}>
                <span className="process-number">{number}</span>
                <span className="process-icon"><Icon size={19} strokeWidth={1.7} /></span>
                <div className="process-copy">
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <span className="process-arrow"><ArrowUpRight size={18} /></span>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="products-section section-pad">
        <div className="content-wrap">
          <ScrollReveal className="section-heading-row products-heading">
            <div>
              <p className="eyebrow"><span /> Produtos Basix</p>
              <h2>Tecnologia própria.<br />Desafios reais.</h2>
            </div>
            <p className="section-intro">Construímos plataformas especializadas para transformar desafios de negócio em experiências digitais inteligentes.</p>
          </ScrollReveal>
          <div className="product-grid">
            {products.map((product, index) => (
              <ScrollReveal className="product-card" delay={index * 70} key={product.number}>
                <div className="product-card-top"><span>{product.number}</span><span>{product.category}</span></div>
                <p className="product-name">{product.name}</p>
                <h3>{product.headline}</h3>
                <p className="product-description">{product.description}</p>
                <a className="product-link" href={product.href}>{product.label}<ArrowRight size={16} /></a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="possibilidades" className="capabilities-section section-pad">
        <div className="content-wrap capabilities-grid">
          <ScrollReveal className="capabilities-intro">
            <p className="eyebrow eyebrow-light"><span /> O que podemos construir</p>
            <h2>Uma boa ideia não precisa caber numa categoria.</h2>
            <p>
              Cada produto começa pelas pessoas que vai atender e pelo que precisa tornar possível.
              A tecnologia vem para dar forma a essa visão.
            </p>
            <a className="button button-outline-light" href={BASIX_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Conte sua ideia pelo WhatsApp <WhatsAppIcon size={16} /></a>
          </ScrollReveal>

          <div className="capability-list">
            {capabilities.map(({ number, title, detail, icon: Icon }, index) => (
              <ScrollReveal className="capability-card" delay={index * 65} key={number}>
                <div className="capability-card-top">
                  <span>{number}</span><Icon size={20} strokeWidth={1.6} />
                </div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projeto" className="project-section client-logos-section section-pad">
        <div className="content-wrap">
          <ScrollReveal className="section-heading-row project-heading">
            <div>
              <p className="eyebrow"><span /> Cases</p>
              <h2>Produtos digitais<br />feitos junto com clientes.</h2>
            </div>
          </ScrollReveal>
        </div>
        <div className="client-marquee" aria-label="Clientes Basix">
          <div className="client-marquee-track">
            {[...clientLogos, ...clientLogos].map((client, index) => {
              const isClone = index >= clientLogos.length;
              return (
                <a
                  className="client-marquee-item"
                  href={client.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={isClone ? undefined : `Visitar ${client.name}`}
                  aria-hidden={isClone ? true : undefined}
                  tabIndex={isClone ? -1 : undefined}
                  key={`${client.id}-${isClone ? "clone" : "original"}`}
                >
                  <span
                    className={`client-logo client-logo-${client.id}`}
                    role="img"
                    aria-label={isClone ? undefined : client.name}
                    aria-hidden={isClone ? true : undefined}
                    style={{ backgroundImage: `url("${client.logo}")` }}
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="founder-section">
        <div className="content-wrap founder-layout">
          <ScrollReveal className="founder-mark"><span>B</span><i /></ScrollReveal>
          <ScrollReveal className="founder-copy" delay={80}>
            <p className="eyebrow eyebrow-light"><span /> Uma visão de founder</p>
            <blockquote>“O melhor software começa com uma boa pergunta: o que vale a pena construir?”</blockquote>
            <p className="founder-signature">Basix Digital <span>·</span> Estratégia que vira produto</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="contact-bridge section-pad">
        <ScrollReveal className="content-wrap contact-bridge-inner">
          <div>
            <p className="eyebrow"><span /> Próximo passo</p>
            <h2>Tem uma ideia na cabeça?<br /><span>Vamos dar forma a ela.</span></h2>
          </div>
          <div className="flex flex-col items-start gap-4"><a className="button button-orange" href={BASIX_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Falar pelo WhatsApp <WhatsAppIcon size={17} /></a><a className="text-sm font-semibold underline underline-offset-4" href="#go-to-ai">Prefiro preencher o formulário</a></div>
        </ScrollReveal>
      </section>

      <div className="contact-section"><LeadCapture /></div>

      <footer className="site-footer">
        <div className="content-wrap footer-inner">
          <a href="#inicio" aria-label="Basix Digital — início">
            <BasixLogoFull className="h-8 w-auto text-[var(--basix-paper)]" aria-hidden="true" />
          </a>
          <p>Estratégia, produto e tecnologia para ideias que merecem existir.</p>
          <div className="footer-links">
            <a href="/stream">Basix Stream</a><a href="/wellness">Basix Wellness</a>
            <a href="/policy">Privacidade</a><a href="/terms">Termos</a>
            <a href="https://www.instagram.com/basix.digital/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Basix Digital</span>
        </div>
        <div className="footer-wordmark" aria-hidden="true">BASIX DIGITAL</div>
      </footer>
    </main>
  );
}
