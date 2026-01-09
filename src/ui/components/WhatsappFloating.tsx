import React from "react";

const phone = import.meta.env.VITE_WHATSAPP_PHONE || "5599999999999";
const text = encodeURIComponent(import.meta.env.VITE_WHATSAPP_TEXT || "Olá! Quero saber mais sobre a EnglishTech.");
const url = `https://wa.me/${phone}?text=${text}`;

export function WhatsappFloating() {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-40 btn bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-soft rounded-2xl px-4 py-2 font-extrabold"
      aria-label="WhatsApp"
      title="Falar no WhatsApp"
    >
      WhatsApp
    </a>
  );
}
