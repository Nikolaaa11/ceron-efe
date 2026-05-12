"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Inicio" },
  { id: "evento", label: "El evento" },
  { id: "timeline", label: "Cronología" },
  { id: "provision", label: "Provisión" },
  { id: "capex", label: "CAPEX" },
  { id: "anomalias", label: "Anomalías" },
  { id: "escenarios", label: "Escenarios" },
  { id: "matriz", label: "Riesgo" },
  { id: "redflags", label: "Red flags" },
  { id: "cumplimiento", label: "Cumplimiento" },
  { id: "recuperacion", label: "2025" },
  { id: "recomendaciones", label: "Acciones" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      // Detect active section
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el) {
          const r = el.getBoundingClientRect();
          if (r.top <= 120 && r.bottom > 120) {
            setActive(s.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-12 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-ink">
            <path d="M12 2 L20 8 V20 H4 V8 Z" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="8.5" cy="14" r="1.3" fill="currentColor" />
            <circle cx="15.5" cy="14" r="1.3" fill="currentColor" />
            <path d="M7 20 L5 22 M17 20 L19 22" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <span className="text-[13px] font-medium tracking-tight text-ink">
            EFE × San Bernardo
          </span>
        </a>
        <div className="hidden lg:flex items-center gap-1">
          {SECTIONS.slice(1).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-[12px] px-3 py-1.5 rounded-full transition-all duration-200 ${
                active === s.id
                  ? "text-ink font-medium"
                  : "text-slate-500 hover:text-ink"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
        <a
          href="#descargas"
          className="text-[12px] font-medium text-accent-blue hover:underline"
        >
          Descargas
        </a>
      </div>
    </nav>
  );
}
