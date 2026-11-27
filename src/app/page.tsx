import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Clapperboard,
  Code2,
  Compass,
  Layers3,
  Play,
  Sparkles,
} from "lucide-react";
import BasixLogoFull from "@/components/basix-logo-full";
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

export default function BasixDigitalLanding() {
  return (
    <main className="basix-site min-h-screen overflow-hidden">
      <header className="site-header">
        <div className="site-header-inner">
          <a href="#inicio" aria-label="Basix Digital — início" className="brand-link">
            <BasixLogoFull className="h-9 w-auto text-[var(--basix-ink)]" aria-hidden="true" />
          </a>
          <nav aria-label="Navegação principal" className="site-nav">
            <a href="#processo">Como trabalhamos</a>
            <a href="#possibilidades">O que criamos</a>
            <a href="#projeto">Projeto em produção</a>
          </nav>
          <a className="button button-small button-dark" href="#go-to-ai">
            Vamos conversar <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      <section id="inicio" className="hero-section">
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
              <a className="button button-orange" href="#go-to-ai">
                Vamos desenhar seu produto <ArrowRight size={17} />
              </a>
              <a className="text-link" href="#processo">
                Conheça o processo <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-proofline">
              <span className="proof-mark" />
              <p>Uma equipe parceira para pensar, construir e evoluir.</p>
            </div>
          </div>

          <div className="journey-visual" aria-label="Jornada de construção de um produto digital">
            <div className="journey-topline">
              <span>Da ideia ao produto</span>
              <span className="journey-index">B / 01—04</span>
            </div>
            <div className="journey-rail" aria-hidden="true"><span /></div>
            <div className="journey-stages">
              {processSteps.map(({ number, title, icon: Icon }, index) => (
                <div className={`journey-stage journey-stage-${index + 1}`} key={number}>
                  <span className="journey-node"><Icon size={17} strokeWidth={1.7} /></span>
                  <span className="journey-stage-number">{number}</span>
                  <span className="journey-stage-name">{title}</span>
                </div>
              ))}
            </div>
            <div className="journey-footer">
              <span>Projeto</span>
              <span>Em construção <span className="status-dot" /></span>
            </div>
            <div className="journey-stamp">BASIX<br />DIGITAL</div>
          </div>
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

      <section id="possibilidades" className="capabilities-section section-pad">
        <div className="content-wrap capabilities-grid">
          <ScrollReveal className="capabilities-intro">
            <p className="eyebrow eyebrow-light"><span /> O que podemos construir</p>
            <h2>Uma boa ideia não precisa caber numa categoria.</h2>
            <p>
              Cada produto começa pelas pessoas que vai atender e pelo que precisa tornar possível.
              A tecnologia vem para dar forma a essa visão.
            </p>
            <a className="button button-outline-light" href="#go-to-ai">Conte sua ideia <ArrowRight size={16} /></a>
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

      <section id="projeto" className="project-section section-pad">
        <div className="content-wrap">
          <ScrollReveal className="section-heading-row project-heading">
            <div>
              <p className="eyebrow"><span /> Em produção</p>
              <h2>Um produto real.<br />Feito para um público real.</h2>
            </div>
            <p className="section-intro">
              O Clarilary é uma plataforma de streaming criada pela Basix com seu parceiro Paulo.
              Um projeto que mostra como uma ideia de conteúdo pode ganhar um espaço próprio.
            </p>
          </ScrollReveal>

          <ScrollReveal className="clarilary-card">
            <div className="clarilary-art" aria-hidden="true">
              <div className="player-frame">
                <div className="player-topbar"><span className="player-dot" /><span /><span /></div>
                <div className="player-scene">
                  <div className="scene-orbit scene-orbit-one" />
                  <div className="scene-orbit scene-orbit-two" />
                  <div className="scene-sun" />
                  <div className="scene-horizon" />
                  <span className="player-play"><Play size={16} fill="currentColor" /></span>
                </div>
                <div className="player-caption"><span /><span /><span /></div>
              </div>
              <span className="art-caption">PLATAFORMA DE STREAMING <span>01 / 01</span></span>
            </div>
            <div className="clarilary-copy">
              <div className="case-label"><span className="status-dot" /> Produto em produção</div>
              <h3>Clarilary</h3>
              <p>
                Uma plataforma de streaming independente, pensada para dar forma a uma experiência
                de conteúdo própria.
              </p>
              <div className="case-divider" />
              <div className="case-meta"><span>Produto digital</span><span>Streaming</span><span>Em produção</span></div>
            </div>
          </ScrollReveal>
          <p className="project-note">Outros projetos entram aqui quando estiverem prontos para serem apresentados.</p>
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
          <a className="button button-orange" href="#go-to-ai">Começar uma conversa <ArrowRight size={17} /></a>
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
            <a href="/policy">Privacidade</a><a href="/terms">Termos</a>
            <a href="https://www.instagram.com/basix.digital/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a>
          </div>
          <span className="footer-copy">© {new Date().getFullYear()} Basix Digital</span>
        </div>
      </footer>
    </main>
  );
}
