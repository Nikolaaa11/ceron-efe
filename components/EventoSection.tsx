"use client";

import { Reveal } from "./Reveal";
import { HECHOS_EVENTO, KPI_EJECUTIVOS } from "@/data/forensic";
import { AlertTriangle, MapPin, Clock, Train } from "lucide-react";

export default function EventoSection() {
  return (
    <section id="evento" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-red)" }}>
            El evento
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            00:14 hrs. Lo Herrera, San Bernardo.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            Choque frontal entre un tren chino CRRC en pruebas operado por EFE y
            una locomotora Fepasa cargada con 2.239 toneladas de cobre. Dos fallecidos.
            Nueve heridos. Causa: autorización indebida de ingreso a la misma vía a dos
            equipos en sentido contrario.
          </p>
        </Reveal>

        {/* KPIs grandes Apple-style */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {KPI_EJECUTIVOS.map((k, i) => (
            <Reveal key={k.label} delay={i * 100}>
              <div className="card p-7 h-full">
                <div
                  className={`font-display font-bold tabular leading-[1] ${
                    k.tone === "red"
                      ? "text-gradient-red"
                      : "text-ink"
                  }`}
                  style={{
                    fontSize: "clamp(28px, 3.2vw, 44px)",
                    letterSpacing: "-0.035em",
                    color: k.tone === "orange" ? "var(--accent-orange)" : undefined,
                    wordBreak: "break-word",
                  }}
                >
                  {k.valor}
                </div>
                <div className="mt-5 text-[15px] font-medium text-ink leading-snug">
                  {k.label}
                </div>
                <div className="mt-2 text-[13px] text-slate-500 leading-normal">
                  {k.sub}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Detalle del evento */}
        <Reveal delay={400}>
          <div className="mt-16 card p-8 lg:p-12">
            <div className="flex items-center gap-2 mb-6">
              <span className="pill pill-red">
                <AlertTriangle size={12} /> Evento material
              </span>
              <span className="pill pill-gray">No revelado específicamente</span>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3 text-slate-500">
                  <MapPin size={14} />
                  <span className="text-[12px] font-medium uppercase tracking-wider">
                    Ubicación
                  </span>
                </div>
                <div className="text-[15px] text-ink">{HECHOS_EVENTO.ubicacion}</div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-slate-500">
                  <Clock size={14} />
                  <span className="text-[12px] font-medium uppercase tracking-wider">
                    Momento
                  </span>
                </div>
                <div className="text-[15px] text-ink">
                  {HECHOS_EVENTO.fecha} · {HECHOS_EVENTO.hora}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-slate-500">
                  <Train size={14} />
                  <span className="text-[12px] font-medium uppercase tracking-wider">
                    Trenes involucrados
                  </span>
                </div>
                <div className="text-[15px] text-ink">
                  SFE-407 (EFE, CRRC, pruebas) × {HECHOS_EVENTO.tren2.codigo} (Fepasa, carga)
                </div>
              </div>
            </div>

            <div className="hairline my-8" />

            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <div className="text-[12px] font-medium uppercase tracking-wider text-slate-500 mb-3">
                  Causa establecida (UIAF + Deutsche Bahn)
                </div>
                <p className="text-[16px] text-ink leading-relaxed">
                  &ldquo;{HECHOS_EVENTO.causa}&rdquo;
                </p>
              </div>
              <div>
                <div className="text-[12px] font-medium uppercase tracking-wider text-slate-500 mb-3">
                  Consecuencias materiales
                </div>
                <ul className="space-y-1.5 text-[15px] text-ink">
                  {HECHOS_EVENTO.consecuencias.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span className="text-slate-300 select-none">·</span>
                      <span className="leading-relaxed">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
