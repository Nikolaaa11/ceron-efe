"use client";

import { Reveal } from "./Reveal";
import { LINEA_TIEMPO } from "@/data/forensic";

const COLOR_BY_TIPO: Record<string, { dot: string; pill: string; label: string }> = {
  normativo: { dot: "#0071e3", pill: "pill-blue", label: "Normativo" },
  contable: { dot: "#0071e3", pill: "pill-blue", label: "Contable" },
  proyecto: { dot: "#5e5ce6", pill: "pill-blue", label: "Proyecto" },
  "red-flag": { dot: "#ff9500", pill: "pill-orange", label: "Red flag" },
  evento: { dot: "#ff3b30", pill: "pill-red", label: "Evento material" },
};

export default function TimelineSection() {
  return (
    <section id="timeline" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4">Cronología forense</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            Tres carriles, una sola narrativa.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            Hechos contables, sistema de comunicaciones / CTC y el caso San Bernardo.
            Trazados desde la excepción regulatoria de 2011 hasta el cierre auditado
            por Deloitte en diciembre de 2025.
          </p>
        </Reveal>

        <div className="mt-16 relative max-w-4xl">
          {/* Línea vertical */}
          <div
            className="absolute left-[15px] top-2 bottom-2 w-px bg-slate-200"
            aria-hidden
          />

          <div className="space-y-10">
            {LINEA_TIEMPO.map((item, i) => {
              const color = COLOR_BY_TIPO[item.tipo] || COLOR_BY_TIPO.contable;
              return (
                <Reveal key={item.fecha + item.titulo} delay={50}>
                  <div className="relative pl-12">
                    {/* Dot */}
                    <div
                      className="absolute left-[8px] top-2 w-[15px] h-[15px] rounded-full ring-4 ring-white z-10"
                      style={{ background: color.dot }}
                      aria-hidden
                    />
                    {/* Card */}
                    <div className="card p-6">
                      <div className="flex items-center justify-between mb-3 gap-2 flex-wrap">
                        <span className="text-[12px] font-mono text-slate-500 tracking-wider tabular">
                          {item.fecha}
                        </span>
                        <span className={`pill ${color.pill}`}>{color.label}</span>
                      </div>
                      <h3 className="text-[19px] font-display font-semibold text-ink mb-2 tracking-tight">
                        {item.titulo}
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-relaxed">
                        {item.descripcion}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
