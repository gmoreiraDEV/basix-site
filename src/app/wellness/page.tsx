"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, HeartPulse, Layers3, MessageCircle, Plus, ShoppingBag, Users, Wallet, ChartNoAxesCombined } from "lucide-react";
import BasixLogoFull from "@/components/basix-logo-full";

const modules = [
  { id: "atendimento", title: "Atenda sem perder oportunidades", category: "Atendimento", description: "Organize conversas e responda dúvidas administrativas com mais agilidade.", benefits: ["Centralização de conversas", "Triagem administrativa", "Encaminhamento para a equipe"], icon: MessageCircle },
  { id: "agenda", title: "Reduza horários ociosos", category: "Agenda", description: "Simplifique a confirmação de horários e o reagendamento de atendimentos.", benefits: ["Lembretes de consultas", "Confirmação de presença", "Reagendamento"], icon: CalendarDays },
  { id: "relacionamento", title: "Mantenha seus clientes por perto", category: "Relacionamento", description: "Organize o relacionamento e as ações de retorno com clientes.", benefits: ["Histórico de contatos", "Fluxos de retorno", "Comunicações autorizadas"], icon: Users },
  { id: "financeiro", title: "Tenha clareza sobre o financeiro", category: "Financeiro", description: "Acompanhe recebimentos, despesas e indicadores da operação.", benefits: ["Contas a pagar e receber", "Visão de caixa", "Indicadores financeiros"], icon: Wallet },
  { id: "comercial", title: "Transforme interesse em atendimento", category: "Comercial", description: "Acompanhe contatos, propostas e oportunidades sem depender de planilhas.", benefits: ["Funil comercial", "Acompanhamento de propostas", "Tarefas de follow-up"], icon: ChartNoAxesCombined },
  { id: "gestao", title: "Conecte sua operação", category: "Gestão", description: "Desenhe uma solução integrada ao fluxo real de trabalho da sua empresa.", benefits: ["Integrações", "Painel operacional", "Fluxos personalizados"], icon: Layers3 },
] as const;

const types = ["Clínica de estética", "Clínica médica ou de emagrecimento", "Nutrição", "Academia ou estúdio", "Spa ou bem-estar", "Outro negócio"];
const sizes = ["Só eu", "2 a 5 pessoas", "6 a 15 pessoas", "16 ou mais"];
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
        setError(result.status === "duplicate" ? "Este e-mail já está registrado. Entre em contato pelo WhatsApp para revisar sua solução." : "Não conseguimos confirmar o envio. Tente novamente ou fale com a Basix pelo WhatsApp.");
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
        <div className="content-wrap flex min-h-[82px] items-center justify-between gap-4">
          <Link href="/" aria-label="Basix Digital — início"><BasixLogoFull className="h-8 w-auto text-[var(--basix-ink)]" aria-hidden="true" /></Link>
          <span className="hidden text-xs font-semibold tracking-[.18em] text-[var(--basix-muted)] sm:block">BASIX / WELLNESS</span>
          <a className="button button-small button-dark" href="#solucoes">Monte sua solução <ArrowUpRight size={15} /></a>
        </div>
      </header>
      <section className="content-wrap grid gap-12 py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-28">
        <div>
          <p className="eyebrow"><span /> Tecnologia para saúde e bem-estar</p>
          <h1 className="mt-6 text-[clamp(2.8rem,6vw,5.6rem)] font-semibold leading-[.98] tracking-[-.075em]">Mais tempo para cuidar. <span className="text-[var(--basix-orange-dark)]">Menos trabalho operacional.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--basix-muted)]">Escolha os desafios que quer resolver, combine as soluções e converse com a Basix apenas quando estiver pronto. Tecnologia pensada para a rotina do seu negócio.</p>
          <a href="#solucoes" className="button button-orange mt-8">Começar a montar minha solução <ArrowRight size={18} /></a>
          <p className="mt-4 text-sm text-[var(--basix-muted)]">Sem compromisso. Sem precisar falar com um vendedor para explorar.</p>
        </div>
        <div className="rounded-sm bg-[var(--basix-ink)] p-7 text-[var(--basix-paper)] sm:p-10">
          <div className="flex items-center justify-between border-b border-white/15 pb-5"><HeartPulse className="text-[var(--basix-orange)]" size={32}/><span className="font-mono text-xs tracking-widest text-white/60">SUA OPERAÇÃO / 01</span></div>
          <h2 className="mt-8 text-3xl font-medium tracking-tight">Você escolhe o caminho.</h2>
          {["Identifique o que precisa melhorar", "Combine soluções para sua rotina", "Valide a proposta com um especialista"].map((label, index) => <div key={label} className="flex items-center gap-4 border-b border-white/15 py-5"><span className="font-mono text-sm text-[var(--basix-orange)]">0{index + 1}</span><span>{label}</span></div>)}
          <p className="mt-6 text-sm leading-relaxed text-white/65">Autonomia para explorar. Pessoas de verdade para ajudar a decidir.</p>
        </div>
      </section>
      <section id="solucoes" className="border-y border-[var(--basix-line)] bg-[var(--basix-white)] py-16 sm:py-24">
        <div className="content-wrap">
          <p className="eyebrow"><span /> Seu negócio, suas escolhas</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">O que você gostaria de resolver hoje?</h2>
          <p className="mt-4 text-[var(--basix-muted)]">Escolha seu perfil e adicione as soluções que fazem sentido para você.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">Tipo de negócio<select value={type} onChange={e => setType(e.target.value)} className="rounded-md border border-[var(--basix-line)] bg-[var(--basix-paper)] p-3 font-normal"><option value="">Selecione</option>{types.map(t => <option key={t}>{t}</option>)}</select></label>
            <label className="grid gap-2 text-sm font-semibold">Tamanho da equipe<select value={size} onChange={e => setSize(e.target.value)} className="rounded-md border border-[var(--basix-line)] bg-[var(--basix-paper)] p-3 font-normal"><option value="">Selecione</option>{sizes.map(s => <option key={s}>{s}</option>)}</select></label>
          </div>
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_320px]">
            <div className="grid gap-4 sm:grid-cols-2">
              {modules.map(({ id, title, category, description, benefits, icon: Icon }) => {
                const active = selected.includes(id);
                return <article key={id} className={"flex flex-col rounded-sm border p-6 transition-colors " + (active ? "border-[var(--basix-orange-dark)] bg-[var(--basix-paper)]" : "border-[var(--basix-line)]")}>
                  <div className="flex items-center justify-between"><Icon size={25} className="text-[var(--basix-orange-dark)]" /><span className="font-mono text-[10px] uppercase tracking-wider text-[var(--basix-muted)]">{category}</span></div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">{title}</h3>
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
              <button type="button" disabled={!type || !size || !chosen.length} onClick={goToContact} className="button button-orange mt-6 w-full disabled:cursor-not-allowed disabled:opacity-50">Validar minha solução <ArrowRight size={16}/></button>
              {(!type || !size || !chosen.length) && <p className="mt-3 text-xs text-white/65">Selecione o perfil e pelo menos uma solução.</p>}
            </aside>
          </div>
          {step === "contact" && <section id="validacao" className="mt-12 rounded-sm border border-[var(--basix-line)] bg-[var(--basix-paper)] p-6 sm:p-10">
            <p className="eyebrow"><span /> Último passo</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">Vamos validar sua solução juntos?</h2>
            <p className="mt-3 text-[var(--basix-muted)]">A equipe Basix recebe suas escolhas e entra em contato para alinhar escopo, investimento e próximos passos. Não é uma contratação nem um agendamento confirmado.</p>
            {status === "success" ? <div role="status" className="mt-6 border-l-4 border-[var(--basix-orange)] p-4"><strong>Solicitação recebida!</strong><p className="mt-2">A equipe Basix entrará em contato.</p></div> : <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
              {([{ key: "name", label: "Seu nome", kind: "text", auto: "name" }, { key: "company", label: "Nome da empresa", kind: "text", auto: "organization" }, { key: "email", label: "E-mail", kind: "email", auto: "email" }, { key: "whatsapp", label: "WhatsApp", kind: "tel", auto: "tel" }]).map(field => <label key={field.key} className="grid gap-2 text-sm font-medium">{field.label}<input name={field.key} type={field.kind} autoComplete={field.auto} required maxLength={180} className="rounded-md border border-[var(--basix-line)] bg-[var(--basix-white)] p-3"/></label>)}
              <label className="flex items-start gap-3 text-sm sm:col-span-2"><input type="checkbox" required className="mt-1 accent-[var(--basix-orange-dark)]"/><span>Concordo com a <Link href="/policy" className="underline">política de privacidade</Link> e autorizo o contato sobre esta solicitação. Não informe dados de pacientes.</span></label>
              {error && <p role="alert" className="text-sm text-red-800 sm:col-span-2">{error}</p>}
              <button type="submit" disabled={status === "sending"} className="button button-dark disabled:opacity-60 sm:col-span-2">{status === "sending" ? "Enviando..." : "Solicitar reunião de validação"} <ArrowRight size={16}/></button>
            </form>}
            <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold underline" href={whatsappLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Prefiro conversar pelo WhatsApp</a>
          </section>}
        </div>
      </section>
      <section className="content-wrap py-16 sm:py-24">
        <p className="eyebrow"><span /> Sem letras miúdas</p><h2 className="mt-4 text-4xl font-semibold tracking-tight">Perguntas frequentes.</h2>
        <div className="mt-8 max-w-3xl">{faq.map(([question, answer]) => <details key={question} className="group border-b border-[var(--basix-line)] py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ChevronDown size={18} className="shrink-0 group-open:rotate-180"/></summary><p className="mt-3 leading-relaxed text-[var(--basix-muted)]">{answer}</p></details>)}</div>
      </section>
      <footer className="bg-[var(--basix-ink)] py-8 text-[var(--basix-paper)]"><div className="content-wrap flex flex-wrap items-center justify-between gap-5"><Link href="/" aria-label="Voltar ao site Basix"><BasixLogoFull className="h-8 w-auto text-[var(--basix-paper)]"/></Link><p className="text-sm text-white/65">Estratégia, produto e tecnologia.</p><div className="flex gap-4 text-sm"><Link href="/policy">Privacidade</Link><Link href="/terms">Termos</Link></div></div></footer>
    </main>
  );
}
