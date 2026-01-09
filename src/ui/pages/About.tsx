import React from "react";
import { Section } from "../components/Section";
import { Shield, Cpu, Users, Target } from "lucide-react";

const cards = [
  {
    icon: <Cpu size={18} className="text-sky-300" />,
    title: "Tecnologia aplicada",
    desc: "Plataforma focada em clareza e velocidade, com trilhas e acompanhamento."
  },
  {
    icon: <Target size={18} className="text-sky-300" />,
    title: "Foco em resultado",
    desc: "Aulas e exercícios práticos, com metas e evolução visível."
  },
  {
    icon: <Users size={18} className="text-sky-300" />,
    title: "Experiência do usuário",
    desc: "Navegação simples, conteúdo bem organizado e CTAs objetivos."
  },
  {
    icon: <Shield size={18} className="text-sky-300" />,
    title: "Confiança e credibilidade",
    desc: "Comunicação institucional forte, com prova social e transparência."
  }
];

export function About() {
  return (
    <Section>
      <div className="max-w-3xl">
        <h1 className="h1">Sobre</h1>
        <p className="p mt-4">
          A EnglishTech é uma empresa de tecnologia no nicho de ensino de inglês. Unimos metodologia prática com uma
          plataforma moderna para tornar o aprendizado mais eficiente, organizado e motivador.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {cards.map((c) => (
          <div key={c.title} className="rounded-2xl glass p-6 shadow-soft">
            <div className="h-10 w-10 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center">
              {c.icon}
            </div>
            <div className="mt-4 font-extrabold">{c.title}</div>
            <div className="mt-2 text-sm text-slate-200/75 leading-relaxed">{c.desc}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-3xl glass p-7 shadow-soft">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="text-xs text-slate-200/60">Missão</div>
            <div className="mt-1 font-extrabold">Simplificar o aprendizado</div>
            <div className="mt-2 text-sm text-slate-200/75">
              Organizar o conteúdo e acelerar a evolução com tecnologia e UX.
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-200/60">Visão</div>
            <div className="mt-1 font-extrabold">Educação mais eficiente</div>
            <div className="mt-2 text-sm text-slate-200/75">
              Reduzir atrito, aumentar consistência e manter o aluno motivado.
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-200/60">Valores</div>
            <div className="mt-1 font-extrabold">Clareza e confiança</div>
            <div className="mt-2 text-sm text-slate-200/75">
              Comunicação transparente, suporte rápido e foco no usuário.
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
