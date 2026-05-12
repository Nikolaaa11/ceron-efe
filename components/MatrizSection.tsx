"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { MATRIZ_RIESGO } from "@/data/forensic";

function cellColor(prob: number, impact: number) {
  const score = prob * impact;
  if (score >= 20) return { bg: "#ff3b30", text: "#fff" };
  if (score >= 15) return { bg: "#ff9500", text: "#fff" };
  if (score >= 10) return { bg: "#ffcc00", text: "#3a2a00" };
  if (score >= 5) return { bg: "#a8e3a1", text: "#1b6f37" };
  return { bg: "#d8eed5", text: "#2c8a47" };
}

export default function MatrizSection() {
  const [hovered, setHovered] = useState<string | null>(null);

  const critic = MATRIZ_RIESGO.riesgos.filter((r) => r.score >= 20);
  const alto = MATRIZ_RIESGO.riesgos.filter((r) => r.score >= 10 && r.score < 20);

  return (
    <section id="matriz" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-red)" }}>
            Matriz de riesgo
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            Probabilidad × Impacto.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            Tres riesgos en zona crítica (score ≥ 20): demandas de las familias víctimas,
            demanda civil de Fepasa y mayor CAPEX forzoso en comunicaciones.
          </p>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-3">
            <div className="card p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="text-[15px] font-medium text-ink">Matriz 5 × 5</div>
                <div className="text-[12px] text-slate-500">Pasa el cursor sobre cada celda</div>
              </div>

              <div className="relative">
                {/* Y-axis label */}
                <div
                  className="absolute -left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[11px] uppercase tracking-[0.16em] text-slate-400 font-medium"
                  style={{ transformOrigin: "left center" }}
                >
                  Impacto
                </div>

                <div className="ml-6">
                  {/* Grid */}
                  <div className="grid grid-cols-[auto_1fr] gap-2">
                    <div className="flex flex-col justify-around text-[11px] text-slate-500 font-mono py-1">
                      {[5, 4, 3, 2, 1].map((y) => (
                        <div key={y}>{y}</div>
                      ))}
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[5, 4, 3, 2, 1].flatMap((yVal) =>
                        [1, 2, 3, 4, 5].map((xVal) => {
                          const score = xVal * yVal;
                          const c = cellColor(xVal, yVal);
                          const cellRiesgos = MATRIZ_RIESGO.riesgos.filter(
                            (r) => r.x === xVal && r.y === yVal
                          );
                          return (
                            <div
                              key={`${xVal}-${yVal}`}
                              className="aspect-square rounded-lg relative flex items-center justify-center transition-all duration-200 cursor-default"
                              style={{
                                background: c.bg,
                                opacity: 0.4 + ((xVal * yVal) / 25) * 0.6,
                              }}
                            >
                              <span
                                className="text-[12px] font-medium tabular"
                                style={{ color: c.text, opacity: 0.5 }}
                              >
                                {score}
                              </span>
                              {cellRiesgos.length > 0 && (
                                <div className="absolute inset-0 flex flex-wrap gap-0.5 items-center justify-center p-1.5">
                                  {cellRiesgos.map((r: any) => (
                                    <div
                                      key={r.nombre}
                                      onMouseEnter={() => setHovered(r.nombre)}
                                      onMouseLeave={() => setHovered(null)}
                                      className="w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-full bg-ink ring-2 ring-white hover:scale-150 transition-transform cursor-pointer"
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* X-axis labels */}
                  <div className="mt-2 ml-[24px] grid grid-cols-5 gap-1.5 text-[11px] text-slate-500 font-mono">
                    {[1, 2, 3, 4, 5].map((x) => (
                      <div key={x} className="text-center">
                        {x}
                      </div>
                    ))}
                  </div>
                  <div className="text-center mt-3 text-[11px] uppercase tracking-[0.16em] text-slate-400 font-medium">
                    Probabilidad →
                  </div>
                </div>

                {hovered && (
                  <div className="absolute top-0 right-0 bg-ink text-white text-[12px] px-3 py-2 rounded-lg shadow-lg max-w-xs">
                    {hovered}
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Riesgos lista */}
          <Reveal className="lg:col-span-2" delay={150}>
            <div className="card p-7 h-full">
              <div className="pill pill-red mb-4">Críticos · score ≥ 20</div>
              <div className="space-y-2 mb-6">
                {critic.map((r) => (
                  <div
                    key={r.nombre}
                    className="flex items-center justify-between p-3 rounded-xl"
                    style={{ background: "rgba(255,59,48,0.06)" }}
                  >
                    <span className="text-[14px] text-ink font-medium">{r.nombre}</span>
                    <span className="text-[16px] font-display font-bold text-accent-red tabular">
                      {r.score}
                    </span>
                  </div>
                ))}
              </div>

              <div className="hairline my-5" />

              <div className="pill pill-orange mb-4">Altos · score 12-15</div>
              <div className="space-y-1.5">
                {alto.map((r) => (
                  <div
                    key={r.nombre}
                    className="flex items-center justify-between py-1.5"
                  >
                    <span className="text-[13px] text-slate-700">{r.nombre}</span>
                    <span className="text-[13px] font-medium text-ink tabular">
                      {r.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
