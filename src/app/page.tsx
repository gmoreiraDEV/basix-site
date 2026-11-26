import { ArrowUpRight, Bot, Check, ChevronDown, Gauge, MessagesSquare, Workflow } from "lucide-react"
import { LeadCapture } from "@/components/lead-capture"

const pains = [
  { icon: MessagesSquare, title: "Cliente esperando resposta", detail: "Atendimento que depende de alguém parar tudo para responder." },
  { icon: Gauge, title: "Lead sem acompanhamento", detail: "Oportunidade esfria quando o próximo passo fica na memória." },
  { icon: Workflow, title: "Processo repetido todo dia", detail: "Tarefas manuais ocupam o tempo que deveria mover o negócio." },
  { icon: Bot, title: "Informação espalhada", detail: "Dados em planilhas, sistemas e conversas que não se conectam." },
]

const steps = [
  ["01", "Entendemos sua operação", "Mapeamos a rotina, as ferramentas e os pontos que mais tomam tempo da equipe."],
  ["02", "Escolhemos o que vale automatizar", "Definimos um fluxo prioritário com objetivo, limites e aprovação humana claros."],
  ["03", "Implementamos com você", "Configuramos a solução nos seus processos e acompanhamos o uso no dia a dia."],
  ["04", "Medimos e evoluímos", "Ajustamos com base no que funciona e ampliamos a automação quando fizer sentido."],
]

export default function BasixDigitalLanding() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08091a] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08091a]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#inicio" className="text-xl font-black tracking-tight">basix<span className="text-[#f244c4]">.</span></a>
          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a className="hover:text-white" href="#oportunidades">O que resolvemos</a>
            <a className="hover:text-white" href="#metodo">Como funciona</a>
            <a className="hover:text-white" href="#sobre">Sobre a Basix</a>
          </nav>
          <a href="#go-to-ai" className="rounded-full bg-[#f244c4] px-5 py-2.5 text-sm font-bold text-[#190b20] transition hover:bg-[#ff77db]">Falar com a Basix</a>
        </div>
      </header>

      <section id="inicio" className="relative px-6 pb-20 pt-36 md:px-10 md:pb-28 md:pt-48">
        <div className="pointer-events-none absolute -right-32 top-24 h-[30rem] w-[30rem] rounded-full bg-[#7b2cff]/20 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 top-72 h-96 w-96 rounded-full bg-[#f244c4]/10 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#f244c4]/30 bg-[#f244c4]/[.08] px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-[#ff8ee0]">IA aplicada à operação da sua empresa</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-.05em] sm:text-6xl lg:text-7xl">A IA trabalhando <span className="text-[#f244c4]">dentro</span> da sua empresa.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/65 md:text-xl">A Basix identifica onde a inteligência artificial pode tirar trabalho repetitivo da sua equipe e implementa fluxos que cabem na sua rotina.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#go-to-ai" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f244c4] px-7 py-4 font-bold text-[#190b20] transition hover:scale-[1.02] hover:bg-[#ff77db]">Mapear oportunidades <ArrowUpRight size={18} /></a>
              <a href="#oportunidades" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white/85 transition hover:border-white/50">Ver o que pode mudar <ChevronDown size={17} /></a>
            </div>
            <p className="mt-7 text-sm text-white/40">Estratégia, implementação e acompanhamento em um só lugar.</p>
          </div>
          <div className="relative rounded-[2rem] border border-white/10 bg-[#111329] p-5 shadow-2xl shadow-[#6a24c4]/10 md:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5"><div><p className="text-sm font-semibold">Operação Basix</p><p className="mt-1 text-xs text-white/40">Exemplo de fluxo assistido por IA</p></div><span className="rounded-full bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">Em andamento</span></div>
            <div className="space-y-3 py-6">
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><p className="text-xs uppercase tracking-wider text-white/40">Entrada</p><p className="mt-2 text-sm">Novo contato chega pelo WhatsApp</p></div>
              <div className="mx-auto h-5 w-px bg-gradient-to-b from-[#f244c4] to-violet-400" />
              <div className="rounded-2xl border border-[#f244c4]/25 bg-[#f244c4]/[.07] p-4"><div className="flex items-center gap-3"><div className="rounded-xl bg-[#f244c4]/15 p-2 text-[#ff8ee0]"><Bot size={18} /></div><div><p className="text-sm font-semibold">IA organiza e prepara</p><p className="mt-1 text-xs text-white/45">Entende o pedido e sugere a próxima ação</p></div></div></div>
              <div className="mx-auto h-5 w-px bg-gradient-to-b from-violet-400 to-emerald-300" />
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-4"><div className="flex items-center gap-3"><div className="rounded-xl bg-emerald-400/10 p-2 text-emerald-300"><Check size={18} /></div><div><p className="text-sm font-semibold">Pessoa revisa e aprova</p><p className="mt-1 text-xs text-white/45">Sua equipe mantém o controle da decisão</p></div></div></div>
            </div>
            <div className="rounded-xl bg-white/[.04] px-4 py-3 text-xs leading-5 text-white/45">Cada automação começa com um processo real e respeita as regras da sua empresa.</div>
          </div>
        </div>
      </section>

      <section id="oportunidades" className="border-y border-white/[.08] bg-white/[.025] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Onde a IA ajuda</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Qual parte da rotina mais pesa hoje?</h2><p className="mt-5 text-lg leading-8 text-white/55">A tecnologia só faz diferença quando resolve um problema que sua equipe sente todos os dias.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{pains.map(({ icon: Icon, title, detail }) => <a key={title} href="#go-to-ai" className="group rounded-3xl border border-white/10 bg-[#101127] p-6 transition hover:-translate-y-1 hover:border-[#f244c4]/50"><Icon className="text-[#f244c4]" size={24} /><h3 className="mt-8 text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/50">{detail}</p><span className="mt-6 inline-flex text-sm font-semibold text-[#ff8ee0]">Explorar solução <ArrowUpRight className="ml-2" size={16} /></span></a>)}</div>
        </div>
      </section>

      <section id="sobre" className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Por que Basix</p><h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">Tecnologia útil começa entendendo o trabalho.</h2><p className="mt-6 text-lg leading-8 text-white/55">A Basix combina visão de negócio, automação e IA para construir processos que a equipe consegue usar, acompanhar e melhorar.</p></div>
          <div className="grid gap-4 sm:grid-cols-2">{[["Feito para sua operação", "Fluxos adaptados aos seus canais, ferramentas e jeito de trabalhar."], ["Pessoas no controle", "A IA pode preparar e organizar; decisões importantes continuam com sua equipe."], ["Começo com foco", "Prioridade para um processo de cada vez, com objetivo e critério de sucesso definidos."], ["Acompanhamento próximo", "Ajustes e orientação para que a solução entre de verdade na rotina."]].map(([title, body]) => <div key={title} className="rounded-3xl border border-white/10 bg-white/[.035] p-6"><Check className="text-[#f244c4]" size={20} /><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-white/50">{body}</p></div>)}</div>
        </div>
      </section>

      <section id="metodo" className="border-y border-white/[.08] bg-[#0d0e22] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">Como funciona</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Da primeira conversa ao fluxo funcionando.</h2></div><div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{steps.map(([number, title, body]) => <article key={number} className="rounded-3xl border border-white/10 bg-[#111329] p-6"><span className="text-sm font-bold tracking-widest text-[#f244c4]">{number}</span><h3 className="mt-8 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-white/50">{body}</p></article>)}</div></div>
      </section>

      <section className="px-6 py-20 text-center md:px-10 md:py-28"><div className="mx-auto max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#ff8ee0]">O próximo passo</p><h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">Sua empresa não precisa de mais uma ferramenta sem uso.</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/55">Vamos conversar sobre a rotina da sua equipe e encontrar um primeiro processo que faça sentido melhorar com IA.</p><a href="#go-to-ai" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#f244c4] px-7 py-4 font-bold text-[#190b20] transition hover:bg-[#ff77db]">Quero conversar com a Basix <ArrowUpRight size={18} /></a></div></section>

      <div className="bg-[#0d0e22]"><LeadCapture /></div>
      <footer className="border-t border-white/10 px-6 py-8 md:px-10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-white/45 sm:flex-row"><a href="#inicio" className="text-lg font-black text-white">basix<span className="text-[#f244c4]">.</span></a><p>© {new Date().getFullYear()} Basix Digital · Inteligência artificial aplicada a negócios.</p><a className="hover:text-white" href="https://www.instagram.com/basix.digital/">Instagram</a></div></footer>
    </main>
  )
}
