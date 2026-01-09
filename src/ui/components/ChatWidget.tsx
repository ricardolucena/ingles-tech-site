import React from "react";
import { MessageCircle, Send, Bot, User, X } from "lucide-react";

type Msg = { role: "bot" | "user"; text: string };

const presetAnswers: Array<{ match: RegExp; answer: string }> = [
  {
    match: /(pre[cç]o|valor|plano)/i,
    answer:
      "Temos planos mensais e trimestrais. Se você me disser seu objetivo (viagem, trabalho, prova), eu te recomendo o melhor."
  },
  {
    match: /(aula|metodologia|como funciona)/i,
    answer:
      "Você estuda por trilhas + aulas ao vivo/gravadas, com exercícios e acompanhamento. A plataforma ajusta o ritmo conforme seu desempenho."
  },
  {
    match: /(tempo|quanto tempo|flu[eê]ncia)/i,
    answer:
      "Depende do ponto de partida e da consistência. Em geral, com 20–30 min/dia dá para ter evolução visível em poucas semanas."
  },
  {
    match: /(contato|whats|telefone|atendente)/i,
    answer:
      "Posso te encaminhar para o WhatsApp agora. Toque no botão verde no canto para falar com um atendente."
  }
];

function botReply(text: string) {
  const found = presetAnswers.find((p) => p.match.test(text));
  return (
    found?.answer ||
    "Perfeito. Me diga: seu nível atual e seu objetivo (viagem, trabalho, conversação, prova)."
  );
}

export function ChatWidget() {
  const [open, setOpen] = React.useState(false);
  const [input, setInput] = React.useState("");
  const [msgs, setMsgs] = React.useState<Msg[]>([
    { role: "bot", text: "Oi! Eu sou o assistente da EnglishTech. Qual seu objetivo com inglês?" }
  ]);

  function send() {
    const t = input.trim();
    if (!t) return;
    setMsgs((m) => [...m, { role: "user", text: t }, { role: "bot", text: botReply(t) }]);
    setInput("");
  }

  return (
    <>
      <button
        className="fixed bottom-6 right-6 z-50 btn-primary shadow-soft"
        onClick={() => setOpen(true)}
        aria-label="Abrir chat"
      >
        <MessageCircle size={18} />
        <span className="hidden sm:inline">Chat</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="absolute bottom-6 right-6 w-[92vw] sm:w-[420px] rounded-2xl glass shadow-soft overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center">
                  <Bot size={16} className="text-sky-300" />
                </div>
                <div className="leading-tight">
                  <div className="font-extrabold">Atendimento</div>
                  <div className="text-xs text-slate-200/70">Resposta instantânea</div>
                </div>
              </div>
              <button className="btn-ghost" onClick={() => setOpen(false)} aria-label="Fechar">
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-auto px-4 py-4 space-y-3">
              {msgs.map((m, idx) => (
                <div
                  key={idx}
                  className={
                    m.role === "user"
                      ? "flex justify-end"
                      : "flex justify-start"
                  }
                >
                  <div
                    className={
                      m.role === "user"
                        ? "max-w-[85%] rounded-2xl rounded-tr-sm bg-sky-500 text-slate-950 px-3 py-2 text-sm font-semibold"
                        : "max-w-[85%] rounded-2xl rounded-tl-sm bg-white/5 border border-white/10 px-3 py-2 text-sm text-slate-100"
                    }
                  >
                    <div className="flex items-start gap-2">
                      {m.role === "user" ? (
                        <User size={14} className="mt-0.5 opacity-80" />
                      ) : (
                        <Bot size={14} className="mt-0.5 text-sky-300" />
                      )}
                      <span className="leading-relaxed">{m.text}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => (e.key === "Enter" ? send() : null)}
                  placeholder="Digite sua dúvida..."
                  className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-sky-400/50"
                />
                <button className="btn-primary" onClick={send} aria-label="Enviar">
                  <Send size={16} />
                </button>
              </div>
              <div className="mt-2 text-xs text-slate-200/60">
                Dica: você pode integrar este chat a um webhook (n8n) para atendimento humano/IA.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
