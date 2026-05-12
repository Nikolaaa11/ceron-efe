"use client";

import { Reveal } from "./Reveal";
import { RED_FLAGS, CUMPLIMIENTO } from "@/data/forensic";

export default function RedFlagsSection() {
  return (
    <>
      <section id="redflags" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow mb-4" style={{ color: "var(--accent-orange)" }}>
              Sección 5
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-lg font-display max-w-4xl">
              10 red flags forenses.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="lead mt-6 max-w-3xl">
              Patrones de disclosure detectados en los 17 EEFF revisados que merecen
              inspección por la CMF.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-4">
            {RED_FLAGS.map((rf, i) => (
              <Reveal key={rf.id} delay={(i % 2) * 80}>
                <div className="card p-7 h-full group">
                  <div className="flex items-start gap-5">
                    <div className="shrink-0">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-[13px] font-mono font-semibold tabular"
                        style={{
                          background: "rgba(255,59,48,0.08)",
                          color: "#ff3b30",
                        }}
                      >
                        {rf.id}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[17px] font-display font-semibold text-ink mb-2 tracking-tight leading-snug">
                        {rf.titulo}
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-relaxed">
                        {rf.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="cumplimiento" className="py-24 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow mb-4">Sección 2 · Cumplimiento</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-lg font-display max-w-4xl">
              NIIF y NICSP. Formal sí, sustantivo{" "}
              <span className="text-gradient-red">no.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="lead mt-6 max-w-3xl">
              Evaluación del cumplimiento de los principales estándares aplicables al
              caso. La excepción de NICSP 21 no exime del deber general de imagen fiel
              exigido por NIC 1.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-12 card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="py-4 px-6 text-[11px] uppercase tracking-[0.14em] text-slate-500 font-medium">
                        Estándar
                      </th>
                      <th className="py-4 px-6 text-[11px] uppercase tracking-[0.14em] text-slate-500 font-medium">
                        Requerimiento
                      </th>
                      <th className="py-4 px-6 text-[11px] uppercase tracking-[0.14em] text-slate-500 font-medium">
                        Tratamiento EFE
                      </th>
                      <th className="py-4 px-6 text-[11px] uppercase tracking-[0.14em] text-slate-500 font-medium text-right">
                        Evaluación
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {CUMPLIMIENTO.map((c, i) => (
                      <tr
                        key={c.estandar}
                        className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors"
                      >
                        <td className="py-5 px-6">
                          <span className="font-mono text-[13px] font-medium text-ink tabular">
                            {c.estandar}
                          </span>
                        </td>
                        <td className="py-5 px-6 text-slate-700">{c.req}</td>
                        <td className="py-5 px-6 text-slate-600">{c.efe}</td>
                        <td className="py-5 px-6 text-right">
                          <span
                            className={`pill ${
                              c.eval === "INCUMPLIDO" ? "pill-red" : "pill-orange"
                            }`}
                          >
                            {c.eval}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="text-[12px] text-slate-500 mt-4 italic max-w-3xl">
              Nota: EFE aplica NICSP 21 en lugar de NIC 36 por Oficio CMF 4887 del
              16-feb-2011. Excepción que reduce el rigor del análisis de deterioro pero
              no exime del deber general de revelación.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
