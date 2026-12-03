"use client";

import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, HeartPulse, Layers3, MessageCircle, Plus, ShoppingBag, Users, Wallet, ChartNoAxesCombined, Sparkles, Stethoscope, Apple, Dumbbell, Flower2, Building2, UserRound, UsersRound } from "lucide-react";
import BasixLogoFull from "@/components/basix-logo-full";
import { WELLNESS_BOOKING_URL } from "@/lib/wellness-booking";

const modules = [
  { id: "atendimento", title: "Atenda sem perder oportunidades", category: "Atendimento", description: "Organize conversas e responda dúvidas administrativas com mais agilidade.", benefits: ["Centralização de conversas", "Triagem administrativa", "Encaminhamento para a equipe"], icon: MessageCircle },
  { id: "agenda", title: "Reduza horários ociosos", category: "Agenda", description: "Simplifique a confirmação de horários e o reagendamento de atendimentos.", benefits: ["Lembretes de consultas", "Confirmação de presença", "Reagendamento"], icon: CalendarDays },
  { id: "relacionamento", title: "Mantenha seus clientes por perto", category: "Relacionamento", description: "Organize o relacionamento e as ações de retorno com clientes.", benefits: ["Histórico de contatos", "Fluxos de retorno", "Comunicações autorizadas"], icon: Users },
  { id: "financeiro", title: "Tenha clareza sobre o financeiro", category: "Financeiro", description: "Acompanhe recebimentos, despesas e indicadores da operação.", benefits: ["Contas a pagar e receber", "Visão de caixa", "Indicadores financeiros"], icon: Wallet },
  { id: "comercial", title: "Transforme interesse em atendimento", category: "Comercial", description: "Acompanhe contatos, propostas e oportunidades sem depender de planilhas.", benefits: ["Funil comercial", "Acompanhamento de propostas", "Tarefas de follow-up"], icon: ChartNoAxesCombined },
  { id: "gestao", title: "Conecte sua operação", category: "Gestão", description: "Desenhe uma solução integrada ao fluxo real de trabalho da sua empresa.", benefits: ["Integrações", "Painel operacional", "Fluxos personalizados"], icon: Layers3 },
] as const;

const types = [
  { label: "Clínica de estética", icon: Sparkles },
  { label: "Clínica médica ou de emagrecimento", icon: Stethoscope },
  { label: "Nutrição", icon: Apple },
  { label: "Academia ou estúdio", icon: Dumbbell },
  { label: "Spa ou bem-estar", icon: Flower2 },
  { label: "Outro negócio", icon: Building2 },
];
const sizes = ["Só eu", "2 a 5 pessoas", "6 a 15 pessoas", "16 ou mais"];

function TeamIcon({ level }: { level: number }) {
  if (level === 0) return <UserRound size={38} strokeWidth={1.5} aria-hidden="true" />;
  if (level === 1) return <UsersRound size={38} strokeWidth={1.5} aria-hidden="true" />;
  return (
    <svg width="58" height="42" viewBox="0 0 58 42" fill="none" stroke="currentColor" strokeWidth="2.375" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="26" cy="12" r="5" /><path d="M16 34v-5a10 10 0 0 1 20 0v5" />
      <circle cx="10" cy="15" r="4" /><path d="M2 34v-5a8 8 0 0 1 11-7" />
      <circle cx="42" cy="15" r="4" /><path d="M39 22a8 8 0 0 1 11 7v5" />
      {level === 3 && <path d="M49 6h7M52.5 2.5v7" />}
    </svg>
  );
}
const faq = [
  ["Preciso escolher todas as soluções?", "Não. Comece pelos desafios prioritários. Na conversa final, validamos as combinações e dependências necessárias."],
  ["Já utilizo outro sistema. Preciso trocar?", "Não necessariamente. Avaliamos as integrações disponíveis e a viabilidade de manter suas ferramentas atuais."],
  ["A inteligência artificial vai substituir minha equipe?", "A proposta é apoiar rotinas administrativas. Decisões clínicas e atendimento que exigem avaliação profissional permanecem com as pessoas responsáveis."],
  ["Quanto custa?", "O investimento depende das funcionalidades, volume de uso e integrações. A Basix confirma implantação e mensalidade na reunião. Nesta primeira versão, não exibimos valores sem uma tabela comercial aprovada."],
  ["Selecionar soluções gera uma cobrança?", "Não. Você monta um escopo sem compromisso. Qualquer contratação depende de proposta, validação e aceite."],
];

export default function WellnessPage() {
  const [type, setType] = useState("");
  const [size, setSize] = useState("");
  const sizeIndex = Math.max(0, sizes.indexOf(size));
  const [selected, setSelected] = useState<string[]>([]);
  const [step, setStep] = useState<"catalog" | "contact">("catalog");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const chosen = modules.filter((m) => selected.includes(m.id));

  function toggle(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }
  function goToContact() {
    setStep("contact");
    setStatus("idle");
    setError("");
    requestAnimationFrame(() => document.getElementById("validacao")?.scrollIntoView({ behavior: "smooth" }));
  }
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!type || !size || !chosen.length || status === "sending") return;
    const data = new FormData(e.currentTarget);
    const clean = (key: string) => String(data.get(key) ?? "").trim().replace(/[<>&]/g, "").slice(0, 180);
    const name = clean("name"), email = clean("email"), whatsapp = clean("whatsapp"), company = clean("company");
    if (!name || !email || !whatsapp || !company) { setError("Preencha os dados de contato."); setStatus("error"); return; }
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, whatsapp, company, source: "wellness", message: ["Solicitação de validação Wellness", "Segmento: " + type, "Equipe: " + size, "Soluções: " + chosen.map((m) => m.category).join(", ")].join(" | ") }),
      });
      const result = await response.json();
      if (response.ok && result.status === "success") {
        setStatus("success");
      } else {
        setStatus("error");
        setError("Não conseguimos confirmar o envio. Tente novamente ou fale com a Basix pelo WhatsApp.");
      }
    } catch {
      setStatus("error");
      setError("Não conseguimos confirmar o envio. Tente novamente ou fale com a Basix pelo WhatsApp.");
    }
  }
  const whatsappLink = "https://wa.me/5511991359596?text=" + encodeURIComponent("Olá, Basix! Gostaria de validar minha solução Wellness. Segmento: " + (type || "a definir") + ". Equipe: " + (size || "a definir") + ". Soluções: " + (chosen.map((m) => m.category).join(", ") || "a definir") + ".");

  return (
    <main className="basix-site min-h-screen">
      <header className="border-b border-[var(--basix-line)]">
        <div className="content-wrap wellness-header-inner flex min-h-[82px] items-center justify-between gap-4">
          <Link href="/" aria-label="Basix Digital — início"><BasixLogoFull className="h-8 w-auto text-[var(--basix-ink)]" aria-hidden="true" /></Link>
          <nav aria-label="Navegação principal" className="wellness-nav">
            <Link href="/#processo">Como trabalhamos</Link>
            <Link href="/stream">Basix Stream</Link>
            <details className="products-menu"><summary>Produtos</summary><div className="products-menu-panel"><Link href="/stream">Basix Stream <ArrowUpRight size={14} /></Link><Link href="/wellness">Basix Wellness <ArrowUpRight size={14} /></Link></div></details>
          </nav>
          <a className="button button-small button-dark" href={WELLNESS_BOOKING_URL} target="_blank" rel="noopener noreferrer">Agendar apresentação <CalendarDays size={15} /></a>
        </div>
      </header>
      <section className="content-wrap grid gap-12 py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-28">
        <div>
          <p className="eyebrow"><span /> Tecnologia para saúde e bem-estar</p>
          <h1 className="mt-6 text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[.98] tracking-[-.075em]">Mais tempo para cuidar. <span className="text-[var(--basix-orange-dark)]">Menos trabalho operacional.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--basix-muted)]">Agende uma apresentação para conhecer o Basix Wellness e conversar sobre a rotina do seu negócio. Se preferir, explore as soluções e envie suas necessidades pelo formulário.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5"><a href={WELLNESS_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="button button-orange">Agendar apresentação <CalendarDays size={18} /></a><a href="#solucoes" className="text-sm font-semibold underline underline-offset-4">Montar solução e enviar formulário</a></div>
          <a href="#founders-club" className="mt-6 inline-flex max-w-full items-center gap-2 text-sm font-semibold text-[var(--basix-orange-dark)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            <Sparkles size={18} className="shrink-0" aria-hidden="true" />
            <span>Founders Club — condições para as primeiras 50 empresas</span>
            <ArrowUpRight size={15} className="shrink-0" aria-hidden="true" />
          </a>
        </div>
        <div className="rounded-sm bg-[var(--basix-ink)] p-7 text-[var(--basix-paper)] sm:p-10">
          <div className="flex items-center justify-between border-b border-white/15 pb-5"><HeartPulse className="text-[var(--basix-orange)]" size={32}/><span className="font-mono text-xs tracking-widest text-white/60">SUA OPERAÇÃO / 01</span></div>
          <h2 className="mt-8 text-3xl font-medium tracking-tight">Você escolhe o caminho.</h2>
          {["Identifique o que precisa melhorar", "Combine soluções para sua rotina", "Valide a proposta com um especialista"].map((label, index) => <div key={label} className="flex items-center gap-4 border-b border-white/15 py-5"><span className="font-mono text-sm text-[var(--basix-orange)]">0{index + 1}</span><span>{label}</span></div>)}
          <p className="mt-6 text-sm leading-relaxed text-white/65">Autonomia para explorar. Pessoas de verdade para ajudar a decidir.</p>
        </div>
      </section>
      <section id="founders-club" aria-labelledby="founders-title" className="scroll-mt-6 border-t border-[var(--basix-line)] bg-[var(--basix-paper)] py-14 sm:py-20">
        <div className="content-wrap">
          <div className="grid gap-8 rounded-sm bg-[var(--basix-ink)] p-6 text-[var(--basix-paper)] sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14">
            <div>
              <div className="flex items-center gap-2 text-[var(--basix-orange)]">
                <Sparkles size={18} aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest">Basix Wellness / Founders Club</span>
              </div>
              <h2 id="founders-title" className="mt-6 max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">Seja uma das primeiras empresas a construir o futuro do wellness com a Basix.</h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/75">Estamos construindo uma plataforma modular para negócios de saúde e bem-estar. Quem chega no início participa da evolução do produto e conta com condições especiais de lançamento.</p>
              <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-white/15 py-5">
                <span className="text-5xl font-semibold tracking-tighter text-[var(--basix-orange)]">50</span>
                <span className="max-w-[190px] text-sm leading-snug text-white/80">empresas no programa de fundadores</span>
              </div>
              <a href={WELLNESS_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="button button-orange mt-7">Agendar conversa sobre o programa <CalendarDays size={18} /></a>
              <p className="mt-3 text-sm text-white/70">Escolha um horário para conhecer o programa. A participação é validada na reunião.</p>
            </div>
            <div className="grid gap-0">
              {[
                { title: "Proteção do preço contratado", detail: "Mantenha o preço dos módulos contratados por 24 meses, conforme as condições do contrato." },
                { title: "Vantagem na assinatura anual", detail: "Na contratação anual antecipada, pague o equivalente a 10 mensalidades." },
                { title: "Implantação em condições especiais", detail: "Condições de entrada definidas de acordo com seu escopo." },
                { title: "Acesso antecipado a novidades", detail: "Conheça funcionalidades elegíveis conforme forem disponibilizadas." },
                { title: "Participe da evolução", detail: "Compartilhe feedback e ajude a orientar as prioridades da plataforma." },
              ].map(({ title, detail }) => (
                <div key={title} className="flex items-start gap-3 border-b border-white/15 py-5 first:pt-0">
                  <Check size={20} className="mt-0.5 shrink-0 text-[var(--basix-orange)]" aria-hidden="true" />
                  <div><h3 className="text-base font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-white/70">{detail}</p></div>
                </div>
              ))}
              <p className="mt-5 text-xs leading-relaxed text-white/65">Programa limitado às primeiras 50 empresas contratantes. Funcionalidades, limites de uso, disponibilidade e valores finais serão detalhados na proposta. Módulos futuros podem ter cobrança adicional.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="solucoes" className="border-y border-[var(--basix-line)] bg-[var(--basix-white)] py-16 sm:py-24">
        <div className="content-wrap">
          <p className="eyebrow"><span /> Seu negócio, suas escolhas</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">O que você gostaria de resolver hoje?</h2>
          <p className="mt-4 text-[var(--basix-muted)]">Escolha seu perfil e adicione as soluções que fazem sentido para você.</p>
          <div className="mt-8 grid gap-8">
            <fieldset className="min-w-0">
              <legend className="mb-4 text-sm font-semibold">Tipo de negócio</legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {types.map(({ label, icon: Icon }) => (
                  <label key={label} className="relative cursor-pointer">
                    <input type="radio" name="wellness-business-type" value={label} checked={type === label} onChange={() => setType(label)} className="peer sr-only" />
                    <span className="flex min-h-[116px] flex-col items-center justify-center gap-3 rounded-sm border border-[var(--basix-line)] bg-[var(--basix-paper)] px-3 py-4 text-center transition-colors hover:border-[var(--basix-ink)] peer-checked:border-[var(--basix-orange-dark)] peer-checked:bg-[#fff1e7] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--basix-orange-dark)]">
                      <Icon size={30} strokeWidth={1.6} className="text-[var(--basix-orange-dark)]" aria-hidden="true" />
                      <span className="text-xs font-semibold leading-snug sm:text-sm">{label}</span>
                    </span>
                    {type === label && <Check size={15} aria-hidden="true" className="absolute right-2 top-2 text-[var(--basix-orange-dark)]" />}
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="min-w-0 rounded-sm border border-[var(--basix-line)] bg-[var(--basix-paper)] p-4 sm:p-6">
              <legend className="px-2 text-sm font-semibold">Tamanho da equipe</legend>
              <p className="mb-5 text-sm text-[var(--basix-muted)]">Deslize ou toque na faixa que representa sua equipe.</p>
              <div className="grid grid-cols-4 gap-1 sm:gap-3">
                {sizes.map((label, index) => (
                  <button key={label} type="button" aria-pressed={size === label} onClick={() => setSize(label)} className={"flex min-w-0 flex-col items-center justify-center gap-2 rounded-sm border p-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:p-4 " + (size === label ? "border-[var(--basix-orange-dark)] bg-[#fff1e7] text-[var(--basix-orange-dark)]" : "border-transparent text-[var(--basix-muted)] hover:border-[var(--basix-line)]")}>
                    <span className="flex h-11 items-center justify-center"><TeamIcon level={index} /></span>
                    <span className="text-[11px] font-semibold leading-snug sm:text-sm">{label}</span>
                  </button>
                ))}
              </div>
              <div className="mx-[12.5%] mt-3">
                <input type="range" min={0} max={3} step={1} value={sizeIndex} onChange={e => setSize(sizes[Number(e.target.value)])} onPointerUp={() => { if (!size) setSize(sizes[sizeIndex]); }} onKeyUp={e => { if (!size && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", " "].includes(e.key)) setSize(sizes[sizeIndex]); }} aria-label="Tamanho da equipe" aria-valuetext={size || "Não selecionado; posição inicial: Só eu"} className="block h-7 w-full cursor-pointer accent-[var(--basix-orange-dark)]" />
              </div>
              <p aria-live="polite" className="mt-3 text-center text-sm font-medium">{size || "Selecione o tamanho da equipe"}</p>
            </fieldset>
          </div>
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-4 sm:grid-cols-2">
              {modules.map(({ id, title, category, description, benefits, icon: Icon }) => {
                const active = selected.includes(id);
                return <article key={id} className={"flex flex-col rounded-sm border p-6 transition-colors " + (active ? "border-[var(--basix-orange-dark)] bg-[var(--basix-paper)]" : "border-[var(--basix-line)]")}>
                  <div className="flex items-center gap-3"><Icon size={27} strokeWidth={1.75} className="shrink-0 text-[var(--basix-orange-dark)]" aria-hidden="true" /><h3 className="text-2xl font-semibold tracking-tight">{category}</h3></div>
                  <p className="mt-5 text-base font-semibold leading-snug text-[var(--basix-ink)]">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--basix-muted)]">{description}</p>
                  <details className="mt-4 text-sm"><summary className="cursor-pointer font-medium">O que podemos incluir</summary><ul className="mt-3 space-y-2">{benefits.map(b => <li key={b} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-[var(--basix-orange-dark)]" size={15}/>{b}</li>)}</ul></details>
                  <button type="button" aria-pressed={active} onClick={() => { toggle(id); setStep("catalog"); }} className={"mt-5 flex w-full items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 " + (active ? "border-[var(--basix-ink)] bg-[var(--basix-ink)] text-white" : "border-[var(--basix-line)] hover:border-[var(--basix-ink)]")}>{active ? <Check size={17}/> : <Plus size={17}/>} {active ? "Adicionado — remover" : "Adicionar à solução"}</button>
                </article>;
              })}
            </div>
            <aside className="rounded-sm bg-[var(--basix-ink)] p-6 text-[var(--basix-paper)] lg:sticky lg:top-6">
              <div className="flex items-center gap-3"><ShoppingBag size={22} className="text-[var(--basix-orange)]"/><h3 className="text-xl font-semibold">Minha solução</h3></div>
              <div aria-live="polite" className="mt-5 border-y border-white/15 py-4">
                {chosen.length === 0 ? <p className="text-sm text-white/65">Adicione soluções para montar seu escopo.</p> : <ul className="space-y-3">{chosen.map(m => <li key={m.id} className="flex items-center justify-between gap-2 text-sm"><span>{m.category}</span><button type="button" onClick={() => { toggle(m.id); setStep("catalog"); }} aria-label={"Remover " + m.category} className="text-xs underline text-white/70">Remover</button></li>)}</ul>}
              </div>
              <p className="mt-5 font-mono text-xs uppercase text-white/60">Investimento</p>
              <p className="mt-2 text-xl font-medium">A validar</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">Implantação e mensalidade serão calculadas após validar o escopo e as integrações.</p>
              <a href={WELLNESS_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="button button-orange mt-6 w-full">Agendar apresentação <CalendarDays size={16}/></a>
              <p className="mt-3 text-xs text-white/65">Você pode agendar mesmo sem escolher as soluções.</p>
              <button type="button" disabled={!type || !size || !chosen.length} onClick={goToContact} className="button button-outline-light mt-4 w-full disabled:cursor-not-allowed disabled:opacity-50">Enviar escolhas pelo formulário <ArrowRight size={16}/></button>
              {(!type || !size || !chosen.length) && <p className="mt-3 text-xs text-white/65">Selecione o perfil e pelo menos uma solução.</p>}
            </aside>
          </div>
          {step === "contact" && <section id="validacao" className="mt-12 rounded-sm border border-[var(--basix-line)] bg-[var(--basix-paper)] p-6 sm:p-10">
            <p className="eyebrow"><span /> Vamos conversar</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">Conheça o Wellness com a Basix.</h2>
            <p className="mt-3 text-[var(--basix-muted)]">Escolha um horário para uma apresentação ou envie suas escolhas abaixo para receber nosso contato.</p>
            {status !== "success" && <><a href={WELLNESS_BOOKING_URL} target="_blank" rel="noopener noreferrer" className="button button-orange mt-5">Agendar apresentação <CalendarDays size={17}/></a><h3 className="mt-8 text-xl font-semibold">Prefere enviar pelo formulário?</h3><p className="mt-2 text-sm text-[var(--basix-muted)]">Receberemos suas escolhas para alinhar escopo e próximos passos. O envio não reserva um horário na agenda.</p></>}
            {status === "success" ? <div role="status" className="mt-6 border-l-4 border-[var(--basix-orange)] p-4"><strong>Solicitação recebida e salva!</strong><p className="mt-2">Agora você pode escolher um horário para conversar com a Basix sobre sua solução.</p><a className="button button-orange mt-5 inline-flex" href={WELLNESS_BOOKING_URL} target="_blank" rel="noopener noreferrer"><CalendarDays size={17} /> Agendar conversa</a></div> : <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
              {([{ key: "name", label: "Seu nome", kind: "text", auto: "name" }, { key: "company", label: "Nome da empresa", kind: "text", auto: "organization" }, { key: "email", label: "E-mail", kind: "email", auto: "email" }, { key: "whatsapp", label: "WhatsApp", kind: "tel", auto: "tel" }]).map(field => <label key={field.key} className="grid gap-2 text-sm font-medium">{field.key === "whatsapp" ? <span className="inline-flex items-center gap-2"><WhatsAppIcon /> {field.label}</span> : field.label}<input name={field.key} type={field.kind} autoComplete={field.auto} required maxLength={180} className="rounded-md border border-[var(--basix-line)] bg-[var(--basix-white)] p-3"/></label>)}
              <label className="flex items-start gap-3 text-sm sm:col-span-2"><input type="checkbox" required className="mt-1 accent-[var(--basix-orange-dark)]"/><span>Concordo com a <Link href="/policy" className="underline">política de privacidade</Link> e autorizo o contato sobre esta solicitação. Não informe dados de pacientes.</span></label>
              {error && <p role="alert" className="text-sm text-red-800 sm:col-span-2">{error}</p>}
              <button type="submit" disabled={status === "sending"} className="button button-dark disabled:opacity-60 sm:col-span-2">{status === "sending" ? "Enviando..." : "Enviar minhas escolhas"} <ArrowRight size={16}/></button>
            </form>}
          </section>}
          <p className="mt-8 text-sm text-[var(--basix-muted)]">Precisa falar por outro canal? <a className="underline underline-offset-4" href={whatsappLink} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="mr-1" /> Fale pelo WhatsApp</a>.</p>
        </div>
      </section>
      <section className="content-wrap py-16 sm:py-24">
        <p className="eyebrow"><span /> Sem letras miúdas</p><h2 className="mt-4 text-4xl font-semibold tracking-tight">Perguntas frequentes.</h2>
        <div className="mt-8 max-w-3xl">{faq.map(([question, answer]) => <details key={question} className="group border-b border-[var(--basix-line)] py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ChevronDown size={18} className="shrink-0 group-open:rotate-180"/></summary><p className="mt-3 leading-relaxed text-[var(--basix-muted)]">{answer}</p></details>)}</div>
      </section>
      <footer className="site-footer"><div className="content-wrap footer-inner"><Link href="/" aria-label="Voltar ao site Basix"><BasixLogoFull className="h-8 w-auto text-[var(--basix-paper)]"/></Link><p>Estratégia, produto e tecnologia para ideias que merecem existir.</p><div className="footer-links"><Link href="/stream">Basix Stream</Link><Link href="/wellness">Basix Wellness</Link><Link href="/policy">Privacidade</Link><Link href="/terms">Termos</Link></div><span className="footer-copy">© {new Date().getFullYear()} Basix Digital</span></div><div className="footer-wordmark" aria-hidden="true">BASIX DIGITAL</div></footer>
    </main>
  );
}
