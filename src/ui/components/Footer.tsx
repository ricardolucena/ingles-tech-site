import React from "react";

export function Footer() {
  return (
    <footer className="pb-10">
      <div className="container-x">
        <div className="rounded-2xl glass p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="font-black tracking-tight">EnglishTech</div>
              <div className="text-sm text-slate-200/70">
                Plataforma de inglês com tecnologia, trilhas e acompanhamento.
              </div>
            </div>
            <div className="text-sm text-slate-200/70">
              © {new Date().getFullYear()} EnglishTech. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
