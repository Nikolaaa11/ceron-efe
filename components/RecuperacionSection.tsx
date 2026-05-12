"use client";

import { Reveal } from "./Reveal";
import { DATOS_PUBLICOS_2025, RESULTADO_NETO, PATRIMONIO } from "@/data/forensic";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  ReferenceLine,
  AreaChart,
  Area,
} from "recharts";

export default function RecuperacionSection() {
  return (
    <section id="recuperacion" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-green)" }}>
            Dato público · Sitio Transparencia Activa EFE
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            La recuperación contable que{" "}
            <span style={{ fontFamily: "'New York', serif" }} className="italic">
              enmascara
            </span>{" "}
            la exposición.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            El resultado neto consolidado 2025 mejora un −94% respecto a 2024 (de −M$174.396 MM
            a −M$10.254 MM). Es una cifra contablemente espectacular pero, leída en contexto, no
            atenúa la exposición patrimonial al litigio.
          </p>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="card p-6 lg:p-8">
              <div className="text-[13px] text-slate-500 mb-1">Resultado neto consolidado</div>
              <div className="text-[15px] text-ink font-medium mb-6">M$ millones · anual</div>
              <div className="h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={RESULTADO_NETO} margin={{ top: 8, right: 16, left: 16, bottom: 8 }}>
                    <CartesianGrid stroke="#e8e8ed" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="ano" tick={{ fontSize: 12, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(v: any) => `M$ ${v.toLocaleString("es-CL")} MM`}
                      contentStyle={{ background: "#fff", border: "1px solid #e8e8ed", borderRadius: 12, fontSize: 12 }}
                    />
                    <ReferenceLine y={0} stroke="#86868b" />
                    <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
                      {RESULTADO_NETO.map((d, i) => (
                        <Cell
                          key={i}
                          fill={d.ano === "2025" ? "#34c759" : d.ano === "2024" ? "#ff3b30" : "#1d1d1f"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="card p-6 lg:p-8">
              <div className="text-[13px] text-slate-500 mb-1">Patrimonio neto</div>
              <div className="text-[15px] text-ink font-medium mb-6">M$ millones · sigue empeorando</div>
              <div className="h-[340px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PATRIMONIO} margin={{ top: 8, right: 16, left: 16, bottom: 8 }}>
                    <defs>
                      <linearGradient id="patrim" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff3b30" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#ff3b30" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="#e8e8ed" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="ano" tick={{ fontSize: 12, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      formatter={(v: any) => `M$ ${v.toLocaleString("es-CL")} MM`}
                      contentStyle={{ background: "#fff", border: "1px solid #e8e8ed", borderRadius: 12, fontSize: 12 }}
                    />
                    <Area type="monotone" dataKey="valor" stroke="#ff3b30" strokeWidth={2.5} fill="url(#patrim)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250}>
          <div className="mt-12 card-dark p-8 lg:p-12">
            <div className="grid lg:grid-cols-3 gap-10">
              <div>
                <div className="text-[12px] uppercase tracking-[0.16em] text-accent-yellow mb-3 font-medium">
                  Lectura crítica
                </div>
                <p className="text-[18px] leading-relaxed text-white font-medium">
                  La cifra de 2025 es{" "}
                  <span className="italic" style={{ fontFamily: "'New York', serif" }}>
                    contablemente
                  </span>{" "}
                  espectacular.
                </p>
                <p className="text-[14px] text-slate-300 mt-4 leading-relaxed">
                  Pero la recuperación no proviene de un mejor desempeño operacional del
                  segmento Central. Viene de mayores compensaciones bajo NICSP 20 y otros
                  ingresos no explicados.
                </p>
              </div>

              <div className="space-y-3">
                <div className="text-[12px] uppercase tracking-wider text-slate-400 mb-2">
                  Tres advertencias
                </div>
                {[
                  "La cobertura aritmética puede ser efímera si materializan litigios civiles o el peritaje internacional ratifica obsolescencia técnica.",
                  "El patrimonio sigue siendo negativo: −M$1.016 MM al cierre 2024 y se deteriora levemente en 2025.",
                  "La provisión registrada (M$7.355 MM) sigue cubriendo menos del 10% del escenario base.",
                ].map((t, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="text-accent-red text-[14px] font-bold tabular pt-0.5">
                      0{i + 1}
                    </span>
                    <p className="text-[13px] text-slate-200 leading-relaxed">{t}</p>
                  </div>
                ))}
              </div>

              <div>
                <div className="text-[12px] uppercase tracking-wider text-slate-400 mb-3">
                  Datos del sitio público
                </div>
                <div className="space-y-4">
                  {[
                    { l: "Ingresos operacionales 2025", v: `M$ ${DATOS_PUBLICOS_2025.ingresosOperacionales.toLocaleString("es-CL")} MM` },
                    { l: "Costos operacionales 2025", v: `M$ (${Math.abs(DATOS_PUBLICOS_2025.costosOperacionales).toLocaleString("es-CL")}) MM` },
                    { l: "Resultado neto 2025", v: `M$ ${DATOS_PUBLICOS_2025.resultadoNeto.toLocaleString("es-CL")} MM` },
                    { l: "Resultado neto 2024", v: `M$ ${DATOS_PUBLICOS_2025.resultadoNetoComparativo2024.toLocaleString("es-CL")} MM` },
                  ].map((d) => (
                    <div key={d.l} className="border-b border-white/10 pb-3 last:border-0">
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                        {d.l}
                      </div>
                      <div className="text-[16px] text-white font-medium tabular">{d.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
