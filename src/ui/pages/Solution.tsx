import React from "react";
import { Section } from "../components/Section";
import { CheckCircle2, Layers, Gauge, Wand2, BadgeCheck } from "lucide-react";
import { Link } from "wouter";

const items = [
  { title: "Trilhas por objetivo", desc: "Escolha seu foco e siga um caminho claro até o resultado." },
  { title: "Conteúdo curto e prático", desc: "Menos enrolação, mais prática para o dia a dia." },
  { title: "Revisões inteligentes", desc: "Reforço de pontos fracos e memorização eficiente." },
  { title: "Métricas e acompanhamento", desc: "Progresso visível para manter consistência e motivação." },
  { title: "Atendimento via chat", desc: "Dúvidas rápidas, qualificação e direcionamento para suporte humano." }
];

export function Solution() {
  return (
    <Section>
      <div className="max-w-3xl">
        <h1 className="h1">Solução</h1>
        <p className="p mt-4">
          Um site institucional com visual tecnológico + páginas claras de produto, pensado para explicar bem, gerar
          autoridade e converter em contato, demo ou cadastro.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl glass p-6 shadow-soft md:col-span-2">
          <div className="flex items-center gap-2 text-sm text-slate-200/75">
            <Layers size={16} className="text-sky-300" /> Estrutura recomendada
          </div>
          <div className="mt-3 grid gap-2">
            {items.map((i) => (
              <div key={i.title} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="mt-0.5 text-emerald-300" />
                  <div>
                    <div className="font-extrabold">{i.title}</div>
                    <div className="mt-1 text-sm text-slate-200/75">{i.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl glass p-6 shadow-soft">
          <div className="flex items-center gap-2 text-sm text-slate-200/75">
            <Gauge size={16} className="text-sky-300" /> Performance
          </div>
          <div className="mt-3 text-sm text-slate-200/75 leading-relaxed">
            O projeto já vem com estrutura leve (SPA), assets otimizados e layout pensado para carregar rápido.
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-slate-200/75">
            <Wand2 size={16} className="text-sky-300" /> Chat
          </div>
          <div className="mt-2 text-sm text-slate-200/75 leading-relaxed">
            Chat interno + botão WhatsApp. Dá para integrar com n8n/webhook e evoluir para IA.
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-slate-200/75">
            <BadgeCheck size={16} className="text-sky-300" /> Pronto para crescer
          </div>
          <div className="mt-2 text-sm text-slate-200/75 leading-relaxed">
            Fácil incluir páginas, blog, área do aluno, integrações e tracking de conversão.
          </div>

          <div className="mt-6 grid gap-2">
            <Link href="/contato" className="btn-primary">Pedir orçamento</Link>
            <a href="/" className="btn-ghost">Voltar para Home</a>
          </div>
        </div>
      </div>
    </Section>
  );
}
