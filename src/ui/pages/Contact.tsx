import React from "react";
import { Section } from "../components/Section";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const endpoint = import.meta.env.VITE_CONTACT_WEBHOOK || "";

export function Contact() {
  const [form, setForm] = React.useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      if (!endpoint) {
        // fallback local (sem backend)
        await new Promise((r) => setTimeout(r, 650));
        setStatus("sent");
        return;
      }

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source: "site",
          ts: new Date().toISOString()
        })
      });

      if (!res.ok) throw new Error("HTTP " + res.status);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function set<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-2 items-start">
        <div>
          <h1 className="h1">Contato</h1>
          <p className="p mt-4">
            Quer uma demonstração, orçamento ou tirar dúvidas? Envie a mensagem ou use o chat/WhatsApp.
          </p>

          <div className="mt-8 rounded-3xl glass p-6 shadow-soft">
            <div className="text-sm text-slate-200/70">Atalhos</div>
            <div className="mt-3 grid gap-2 text-sm text-slate-200/80">
              <div>• WhatsApp: botão verde no canto inferior esquerdo</div>
              <div>• Chat: botão “Chat” no canto inferior direito</div>
              <div>• Webhook: VITE_CONTACT_WEBHOOK (para n8n / backend)</div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl glass p-7 shadow-soft">
          <div className="text-sm font-extrabold">Enviar mensagem</div>
          <form className="mt-5 grid gap-3" onSubmit={submit}>
            <input
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-sky-400/50"
              placeholder="Seu nome"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              required
            />
            <input
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-sky-400/50"
              placeholder="E-mail"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              required
            />
            <input
              className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-sky-400/50"
              placeholder="WhatsApp (opcional)"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
            />
            <textarea
              className="min-h-[120px] w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-sm outline-none focus:border-sky-400/50"
              placeholder="Como podemos ajudar?"
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              required
            />
            <button
              className="btn-primary"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando..." : "Enviar"}
            </button>

            {status === "sent" && (
              <div className="text-sm text-emerald-300">
                Mensagem enviada! Em breve entramos em contato.
              </div>
            )}
            {status === "error" && (
              <div className="text-sm text-rose-300">
                Não foi possível enviar agora. Tente novamente ou chame no WhatsApp.
              </div>
            )}
            {!endpoint && (
              <div className="text-xs text-slate-200/60">
                Observação: sem VITE_CONTACT_WEBHOOK configurado, o formulário simula envio (modo estático).
              </div>
            )}
          </form>
        </div>
      </div>
    </Section>
  );
}
