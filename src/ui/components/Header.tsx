import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/cn";

const nav = [
  { href: "/", label: "Home" },
  { href: "/sobre", label: "Sobre" },
  { href: "/solucao", label: "Solução" },
  { href: "/contato", label: "Contato" }
];

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [loc] = useLocation();

  React.useEffect(() => setOpen(false), [loc]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="container-x">
        <div className="mt-3 rounded-2xl glass shadow-soft">
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center">
                <span className="font-black text-sky-300">ET</span>
              </div>
              <div className="leading-tight">
                <div className="font-black tracking-tight">EnglishTech</div>
                <div className="text-xs text-slate-200/70 -mt-0.5">Inglês com tecnologia</div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-2">
              {nav.map((i) => (
                <Link
                  key={i.href}
                  href={i.href}
                  className={cn(
                    "px-3 py-2 rounded-xl text-sm font-semibold transition border",
                    loc === i.href
                      ? "bg-white/10 border-white/15"
                      : "bg-transparent border-transparent hover:bg-white/5 hover:border-white/10"
                  )}
                >
                  {i.label}
                </Link>
              ))}
              <a href="#cta" className="btn-primary">
                Agendar demo
              </a>
            </nav>

            <button
              className="md:hidden btn-ghost"
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {open && (
            <div className="md:hidden px-4 pb-4">
              <div className="grid gap-2">
                {nav.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    className={cn(
                      "px-3 py-2 rounded-xl text-sm font-semibold transition border",
                      loc === i.href
                        ? "bg-white/10 border-white/15"
                        : "bg-transparent border-white/10 hover:bg-white/5"
                    )}
                  >
                    {i.label}
                  </Link>
                ))}
                <a href="#cta" className="btn-primary">
                  Agendar demo
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
