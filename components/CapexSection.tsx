"use client";

import { Reveal } from "./Reveal";
import { CAPEX_COMPARATIVO } from "@/data/forensic";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const POSTERGACIONES = [
  { plazo: "2022-2023", label: "Plazo original", color: "slate" },
  { plazo: "2024", label: "1ª postergación", color: "yellow" },
  { plazo: "2025-2026", label: "2ª postergación", color: "orange" },
  { plazo: "2025-2027", label: "3ª postergación", color: "red" },
];

function formatMMM(v: number) {
  return `M$ ${v / 1000}MM`;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-lg text-[12px] tabular">
      <div className="font-medium text-ink mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ color: p.color }}>
          {p.name}: M$ {p.value.toLocaleString("es-CL")} MM
        </div>
      ))}
    </div>
  );
}

export default function CapexSection() {
  return (
    <section id="capex" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-blue)" }}>
            NIC 16 · Propiedades, planta y equipo
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            La subinversión en comunicaciones es <span className="text-gradient-red">estructural</span>.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            Entre 2021 y 2025 el material rodante crece +40%. La cuenta de equipos de
            comunicaciones cae −20%. El sistema cuya falla está en la causa raíz del
            accidente — el CTC y las radiocomunicaciones — es el que se degrada.
          </p>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          <Reveal className="lg:col-span-2">
            <div className="card p-6 lg:p-8">
              <div className="text-[13px] text-slate-500 mb-1">Valor neto contable</div>
              <div className="text-[15px] text-ink font-medium mb-6">
                Material rodante vs Equipos de comunicaciones (M$ millones)
              </div>
              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={CAPEX_COMPARATIVO} margin={{ top: 16, right: 24, left: 8, bottom: 8 }}>
                    <CartesianGrid stroke="#e8e8ed" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="ano"
                      tick={{ fontSize: 12, fill: "#86868b" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={formatMMM}
                      tick={{ fontSize: 11, fill: "#86868b" }}
                      axisLine={false}
                      tickLine={false}
                      width={70}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend
                      verticalAlign="top"
                      height={28}
                      iconType="circle"
                      wrapperStyle={{ fontSize: 12, paddingBottom: 8 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="materialRodante"
                      name="Material rodante"
                      stroke="#1d1d1f"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#1d1d1f" }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="comunicaciones"
                      name="Equipos comunicaciones"
                      stroke="#ff3b30"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: "#ff3b30" }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="card p-7 h-full flex flex-col">
              <div className="pill pill-orange w-fit mb-4">Postergado 3 veces</div>
              <h3 className="text-[20px] font-display font-semibold text-ink tracking-tight mb-2">
                Proyecto Tren-Tierra + CSV
              </h3>
              <p className="text-[13px] text-slate-600 leading-relaxed mb-6">
                Nuevo sistema de radiocomunicaciones y CTC. El que debió evitar el accidente.
              </p>

              <div className="flex flex-col gap-2 flex-1">
                {POSTERGACIONES.map((p, i) => (
                  <div
                    key={p.plazo}
                    className="flex items-center justify-between rounded-xl px-4 py-3 border"
                    style={{
                      background: i === 0 ? "#f5f5f7" : i === 1 ? "rgba(255,204,0,0.08)" : i === 2 ? "rgba(255,149,0,0.1)" : "rgba(255,59,48,0.08)",
                      borderColor: i === 0 ? "#e8e8ed" : i === 1 ? "rgba(255,204,0,0.3)" : i === 2 ? "rgba(255,149,0,0.3)" : "rgba(255,59,48,0.3)",
                    }}
                  >
                    <div className="text-[15px] font-semibold text-ink tabular">
                      {p.plazo}
                    </div>
                    <div className="text-[12px] text-slate-500">{p.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Deterioro congelado */}
        <Reveal delay={250}>
          <div className="mt-12 card-dark p-10 lg:p-14 relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 opacity-30"
              style={{
                background: "radial-gradient(circle at 80% 20%, rgba(255,149,0,0.15), transparent 50%)",
              }}
            />
            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="text-[12px] uppercase tracking-[0.18em] text-accent-yellow mb-4 font-medium">
                  NICSP 21 · Deterioro de activos
                </div>
                <div className="text-[60px] lg:text-[88px] font-display font-bold leading-none tabular tracking-tightest">
                  M$ 5,89B
                </div>
                <div className="text-[18px] text-slate-300 mt-4 leading-relaxed">
                  Deterioro acumulado PP&amp;E.{" "}
                  <span className="text-white font-medium">Idéntico desde el 31-dic-2021.</span>
                </div>
                <div className="text-[15px] text-slate-400 mt-3 leading-relaxed">
                  4+ años sin ajuste, atravesando pandemia, suspensión del Rancagua Express
                  y el accidente de San Bernardo.
                </div>
              </div>

              <div>
                <div className="text-[13px] uppercase tracking-wider text-slate-400 mb-5 font-medium">
                  Indicadores NICSP 21.32 que debieron gatillar revisión
                </div>
                <div className="space-y-3">
                  {[
                    "a) Cambios significativos adversos en el alcance o uso del activo",
                    "b) Cambios desfavorables significativos en el entorno tecnológico, legal o de gobierno",
                    "c) Evidencia de daño físico",
                    "d) Indicador de obsolescencia técnica",
                  ].map((t) => (
                    <div key={t} className="flex gap-3 items-start">
                      <div className="w-5 h-5 rounded-full bg-accent-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8 L7 12 L13 4" stroke="#34c759" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </div>
                      <div className="text-[14px] text-slate-200 leading-relaxed">{t}</div>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-6 p-4 rounded-xl border"
                  style={{
                    background: "rgba(255,59,48,0.1)",
                    borderColor: "rgba(255,59,48,0.3)",
                  }}
                >
                  <div className="text-[13px] text-accent-red font-medium leading-relaxed">
                    EFE no aplicó reevaluación tras accidente con peritaje internacional anunciado
                    → riesgo de corrección retrospectiva por subestimación histórica del deterioro.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
