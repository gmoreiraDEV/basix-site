import { ArrowUpRight, Bot, Check, ChevronDown, Gauge, MessagesSquare, Workflow } from "lucide-react"
import { LeadCapture } from "@/components/lead-capture"
import BasixLogoFull from "@/components/basix-logo-full"

const pains = [
  { icon: MessagesSquare, title: "Contato esperando resposta", detail: "As conversas chegam por canais diferentes e ficam sem dono." },
  { icon: Gauge, title: "Follow-up esquecido", detail: "Sem um lembrete claro, a proposta fica parada na caixa de entrada." },
  { icon: Workflow, title: "Proposta feita do zero", detail: "A equipe repete as mesmas etapas a cada novo pedido." },
  { icon: Bot, title: "Vendas sem visão do todo", detail: "Cada pessoa acompanha os contatos do próprio jeito." },
]

const steps = [
  ["01", "Mapeamos seu processo comercial", "Vemos como os contatos chegam, quem acompanha cada oportunidade e onde o fluxo para."],
  ["02", "Definimos o primeiro ajuste", "Escolhemos com você o que organizar ou automatizar primeiro."],
  ["03", "Configuramos as ferramentas", "Preparamos o CRM e os fluxos de proposta, follow-up ou agenda que fizerem sentido."],
  ["04", "Acompanhamos o uso", "Sua equipe usa o processo no dia a dia e nos conta onde precisa de ajuste."],
]

const products = [
  ["Basix Lead", "Reúna os contatos", "Capture, organize e qualifique leads em um CRM para a equipe acompanhar."],
  ["Basix Flow", "Mantenha o processo andando", "Automatize propostas, follow-ups e agendamentos para cada oportunidade ter um próximo passo."],
  ["Basix Scale", "Enxergue o que acontece", "Acompanhe o comercial em painéis, use IA no WhatsApp e retome conversas paradas."],
]

export default function BasixDigitalLanding() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08091a] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08091a]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#inicio" aria-label="Basix Digital"><BasixLogoFull className="h-9 w-auto text-white" aria-hidden="true" /></a>
          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a className="hover:text-white" href="#produtos">Produtos</a>
            <a className="hover:text-white" href="#metodo">Como funciona</a>
            <a className="hover:text-white" href="#oportunidades">Problemas que resolvemos</a>
          </nav>
          <a href="#go-to-ai" className="rounded-full bg-[#f244c4] px-5 py-2.5 text-sm font-bold text-[#190b20] transition hover:bg-[#ff77db]">Organizar meu comercial</a>
        </div>
      </header>

      <section id="inicio" className="relative px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48">
        <div className="pointer-events-none absolute -right-32 top-24 h-[30rem] w-[30rem] rounded-full bg-[#7b2cff]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 top-72 h-96 w-96 rounded-full bg-[#f244c4]/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f244c4]/30 bg-[#f244c4]/[.08] px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#ff8ee0]">CRM, automações e IA para vendas</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-.05em] sm:text-6xl lg:text-7xl">Saiba quem precisa de atenção e <span className="text-[#f244c4]">qual é o próximo passo.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65 md:text-xl">A Basix organiza contatos, propostas e follow-ups num processo comercial que sua equipe consegue acompanhar.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#go-to-ai" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f244c4] px-7 py-4 font-bold text-[#190b20] transition hover:scale-[1.02] hover:bg-[#ff77db]">Quero organizar meus leads <ArrowUpRight size={18} /></a>
              <a href="#produtos" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white/85 transition hover:border-white/50">Conhecer a Basix <ChevronDown size={17} /></a>
            </div>
            <p className="mt-7 text-sm text-white/40">Lead, proposta e follow-up no mesmo processo.</p>
          </div>
          <div className="relative rounded-[2rem] border border-white/10 bg-[#111329] p-5 shadow-2xl shadow-[#6a24c4]/10 md:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-sm font-semibold">Exemplo de fluxo</p><p className="mt-1 text-xs text-white/40">Do novo contato ao próximo passo</p></div><span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white/60">Demonstração</span></div>
            <div className="space-y-3 py-6">
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><p className="text-xs uppercase tracking-wider text-white/40">Basix Lead</p><p className="mt-2 text-sm">Novo contato registrado no CRM</p></div>
              <div className="mx-auto h-5 w-px bg-gradient-to-b from-[#f244c4] to-violet-400" />
              <div className="rounded-2xl border border-[#f244c4]/25 bg-[#f244c4]/[.07] p-4"><div className="flex items-center gap-3"><div className="rounded-xl bg-[#f244c4]/15 p-2 text-[#ff8ee0]"><Workflow size={18} /></div><div><p className="text-sm font-semibold">Basix Flow</p><p className="mt-1 text-xs text-white/45">Proposta e lembrete de follow-up preparados</p></div></div></div>
              <div className="mx-auto h-5 w-px bg-gradient-to-b from-violet-400 to-emerald-300" />
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-400/10 p-2 text-emerald-300"><Check size={18} /></div><div><p className="text-sm font-semibold">Equipe acompanha o retorno</p><p className="mt-1 text-xs text-white/45">O contato e a próxima tarefa ficam registrados</p></div></div></div>
            </div>
            <div className="rounded-xl bg-white/[.04] px-4 py-3 text-xs leading-5 text-white/45">Exemplo ilustrativo. Os fluxos partem do processo de cada empresa.</div>
          </div>
        </div>
      </section>

      <section id="oportunidades" className="border-y border-white/[.08] bg-white/[.025] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Onde o processo emperra</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Em que etapa os contatos costumam parar?</h2><p className="mt-5 text-lg leading-8 text-white/55">A Basix começa pelas tarefas que fazem sua equipe perder o fio da conversa com cada lead.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{pains.map(({ icon: Icon, title, detail }) => <a key={title} href="#go-to-ai" className="group rounded-3xl border border-white/10 bg-[#101127] p-6 transition hover:-translate-y-1 hover:border-[#f244c4]/50"><Icon className="text-[#f244c4]" size={24} /><h3 className="mt-8 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/50">{detail}</p><span className="mt-6 inline-flex text-sm font-semibold text-[#ff8ee0]">Explorar solução <ArrowUpRight className="ml-2" size={16} /></span></a>)}</div>
        </div>
      </section>

      <section id="produtos" className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">A proposta da Basix</p><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">Do primeiro contato ao follow-up, cada etapa tem lugar.</h2><p className="mt-6 text-lg leading-8 text-white/55">Use as ferramentas da Basix para organizar o comercial e acompanhar o que precisa acontecer depois.</p></div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">{products.map(([name, title, body]) => <article key={name} className="rounded-3xl border border-white/10 bg-white/[.035] p-7"><p className="text-sm font-bold text-[#ff8ee0]">{name}</p><h3 className="mt-5 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/55">{body}</p></article>)}</div>
        </div>
      </section>

      <section id="metodo" className="border-y border-white/[.08] bg-[#0d0e22] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Como funciona</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Organize o processo comercial, etapa por etapa.</h2></div><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, body]) => <article key={number} className="rounded-3xl border border-white/10 bg-[#111329] p-6"><span className="text-sm font-bold tracking-widest text-[#f244c4]">{number}</span><h3 className="mt-8 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/50">{body}</p></article>)}</div></div>
      </section>

      <section className="px-6 py-20 text-center md:px-10 md:py-28"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Vamos conversar</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Mostre onde os leads ficam pelo caminho.</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/55">Conte como sua equipe acompanha contatos e propostas. A gente conversa sobre o que a Basix pode organizar no seu processo.</p><a href="#go-to-ai" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#f244c4] px-7 py-4 font-bold text-[#190b20] transition hover:bg-[#ff77db]">Quero falar sobre meu comercial <ArrowUpRight size={18} /></a></div></section>

      <section className="border-y border-white/[.08] bg-[#0d0e22] px-6 py-20 md:px-10"><div className="mx-auto max-w-4xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Perguntas frequentes</p><h2 className="mt-4 text-3xl font-semibold md:text-4xl">Antes de começar</h2><div className="mt-8 divide-y divide-white/10">{[
        ["A Basix é um sistema ou um serviço?", "A Basix reúne CRM e automações para organizar o processo comercial. A conversa inicial ajuda a definir quais ferramentas e etapas fazem sentido para sua operação."],
        ["Preciso trocar as ferramentas que já uso?", "Depende dos sistemas e do processo atual. Primeiro mapeamos o que sua equipe usa; depois avaliamos como conectar ou organizar as etapas."],
        ["A IA fala direto com meus clientes?", "Cada fluxo é configurado com você. Podemos definir o que a IA prepara e em quais etapas a equipe precisa revisar antes de enviar."],
        ["Como começo?", "Preencha o formulário e conte onde os contatos ou follow-ups ficam parados. A equipe Basix entra em contato para conversar sobre o processo."],
      ].map(([question, answer]) => <details key={question} className="group py-5"><summary className="cursor-pointer list-none pr-8 text-lg font-medium marker:hidden">{question}<span className="float-right text-[#ff8ee0] transition group-open:rotate-45">+</span></summary><p className="mt-3 max-w-3xl text-base leading-7 text-white/55">{answer}</p></details>)}</div></div></section>
      <div className="bg-[#0d0e22]"><LeadCapture /></div>
      <footer className="border-t border-white/10 px-6 py-8 md:px-10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-white/45 sm:flex-row"><a href="#inicio" aria-label="Basix Digital"><BasixLogoFull className="h-8 w-auto text-white" aria-hidden="true" /></a><div className="flex flex-col items-center gap-2 sm:items-end"><p>© {new Date().getFullYear()} Basix Digital · CRM e automações para vendas.</p><div className="flex gap-4"><a className="hover:text-white" href="/policy">Privacidade</a><a className="hover:text-white" href="/terms">Termos</a><a className="hover:text-white" href="https://www.instagram.com/basix.digital/">Instagram</a></div></div></div></footer>
    </main>
  )
}
