import React from "react";
import { Link } from "wouter";
import { Section } from "../components/Section";
import { CheckCircle2, Sparkles, Shield, Zap, LineChart, GraduationCap } from "lucide-react";

const features = [
  {
    icon: <Zap size={18} className="text-sky-300" />,
    title: "Aprendizado acelerado",
    desc: "Trilhas objetivas e exercícios rápidos para evoluir sem perder tempo."
  },
  {
    icon: <LineChart size={18} className="text-sky-300" />,
    title: "Acompanhamento em tempo real",
    desc: "Indicadores de progresso e recomendações de próximas lições."
  },
  {
    icon: <Shield size={18} className="text-sky-300" />,
    title: "Experiência confiável",
    desc: "Interface clara, responsiva e otimizada para performance."
  }
];

const bullets = [
  "Trilhas por objetivo (viagem, trabalho, conversação, provas)",
  "Conteúdos curtos, práticos e revisões inteligentes",
  "Relatórios de evolução e metas semanais",
  "Suporte via chat e WhatsApp"
];

export function Home() {
  return (
    <>
      <Section className="pt-6">
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="badge"><Sparkles size={14} className="text-sky-300" /> Plataforma tech</span>
              <span className="badge"><GraduationCap size={14} className="text-sky-300" /> Inglês prático</span>
              <span className="badge"><Shield size={14} className="text-sky-300" /> UX e performance</span>
            </div>

            <h1 className="h1 mt-5">
              Inglês com tecnologia para evoluir de verdade.
            </h1>

            <p className="p mt-4">
              A EnglishTech combina trilhas inteligentes, conteúdo direto ao ponto e acompanhamento
              para acelerar sua evolução — com experiência moderna, rápida e confiável.
            </p>

            <div className="mt-6 flex flex-wrap gap-3" id="cta">
              <a href="/contato" className="btn-primary">Quero uma demo</a>
              <Link href="/solucao" className="btn-ghost">Ver a solução</Link>
            </div>

            <div className="mt-7 grid gap-2">
              {bullets.map((b) => (
                <div key={b} className="flex items-start gap-2 text-sm text-slate-200/85">
                  <CheckCircle2 size={16} className="mt-0.5 text-emerald-300" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl glass p-6 shadow-soft">
            <div className="rounded-2xl bg-black/25 border border-white/10 p-5">
              <div className="text-sm text-slate-200/70">Prévia do produto</div>
              <div className="mt-2 text-2xl font-black tracking-tight">Dashboard de progresso</div>
              <div className="mt-4 grid gap-3">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-200/70">Meta semanal</div>
                  <div className="mt-1 text-lg font-extrabold">4 aulas + 3 revisões</div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-200/70">Evolução</div>
                  <div className="mt-1 text-lg font-extrabold">+18% nas últimas 2 semanas</div>
                </div>
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <div className="text-xs text-slate-200/70">Próxima lição</div>
                  <div className="mt-1 text-lg font-extrabold">Conversação: situações do dia a dia</div>
                </div>
              </div>
              <div className="mt-4 text-xs text-slate-200/60">
                (Conteúdo ilustrativo — adaptamos para a solução real da empresa.)
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <h2 className="h2">Uma experiência moderna, com foco em resultado</h2>
            <p className="p mt-2 max-w-2xl">
              Site institucional pensado para gerar credibilidade, explicar o produto com clareza e conduzir o usuário à ação.
            </p>
          </div>
          <Link href="/contato" className="btn-primary">Falar com a equipe</Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl glass p-5 shadow-soft">
              <div className="h-10 w-10 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center">
                {f.icon}
              </div>
              <div className="mt-4 font-extrabold">{f.title}</div>
              <div className="mt-2 text-sm text-slate-200/75 leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl glass p-7 shadow-soft">
          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] items-center">
            <div>
              <h2 className="h2">Chat interativo para dúvidas e qualificação</h2>
              <p className="p mt-2">
                O visitante pode tirar dúvidas em tempo real, receber respostas automáticas e ser direcionado para WhatsApp,
                formulário ou agendamento. Também dá para integrar com n8n/webhook.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a className="btn-ghost" href="/contato">Configurar atendimento</a>
                <a className="btn-primary" href="#cta">Ver CTA</a>
              </div>
            </div>

            <div className="rounded-2xl bg-black/25 border border-white/10 p-5">
              <div className="text-sm font-extrabold">Exemplos de fluxos</div>
              <div className="mt-3 grid gap-2 text-sm text-slate-200/80">
                <div>• “Qual seu nível?” → iniciante/intermediário/avançado</div>
                <div>• “Objetivo?” → viagem/trabalho/prova</div>
                <div>• “Quer falar com humano?” → WhatsApp</div>
                <div>• “Agendar demo” → formulário + e-mail</div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
