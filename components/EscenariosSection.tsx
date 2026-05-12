"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";
import { ESCENARIOS } from "@/data/forensic";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLOR_MAP: Record<string, { bg: string; ring: string; text: string; fills: string[] }> = {
  green: {
    bg: "#e8f7ed",
    ring: "#34c759",
    text: "#1b6f37",
    fills: ["#34c759", "#5fd17e", "#86dba1", "#a8e3bd", "#c9ecd6", "#dcefe2"],
  },
  orange: {
    bg: "#fff3e0",
    ring: "#ff9500",
    text: "#a85d00",
    fills: ["#ff9500", "#ffa733", "#ffb959", "#ffca80", "#ffd9a3", "#ffe5be"],
  },
  red: {
    bg: "#ffeae8",
    ring: "#ff3b30",
    text: "#a31a12",
    fills: ["#ff3b30", "#ff6259", "#ff8b80", "#ffb1aa", "#ffd0cd", "#ffe1df"],
  },
};

export default function EscenariosSection() {
  const [tab, setTab] = useState(1); // base por defecto

  const sc = ESCENARIOS[tab];
  const colors = COLOR_MAP[sc.color];

  return (
    <section id="escenarios" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-red)" }}>
            Sección 4 · Riesgo patrimonial
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            Tres escenarios.{" "}
            <span style={{ fontFamily: "'New York', serif" }} className="italic">
              Un mismo
            </span>{" "}
            riesgo subdimensionado.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            La exposición estimada oscila entre M$31.650 MM (optimista) y M$169.500 MM
            (pesimista). La provisión registrada al cierre 2025 (M$7.355 MM) cubre menos
            del 10% del escenario base. Selecciona un escenario para ver el desglose.
          </p>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={300}>
          <div className="mt-12 inline-flex p-1 bg-slate-100 rounded-full">
            {ESCENARIOS.map((s, i) => (
              <button
                key={s.tipo}
                onClick={() => setTab(i)}
                className={`px-6 py-2.5 rounded-full text-[14px] font-medium transition-all duration-300 ${
                  tab === i ? "bg-white shadow-sm text-ink" : "text-slate-500 hover:text-ink"
                }`}
              >
                {s.tipo}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Contenido */}
        <Reveal delay={150}>
          <div
            key={tab}
            className="mt-10 card p-8 lg:p-12 transition-all duration-500"
            style={{ borderColor: colors.ring + "40" }}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="pill" style={{ background: colors.bg, color: colors.text }}>
                  Escenario {sc.tipo}
                </div>
                <div className="mt-6 font-display font-bold leading-[1] tabular tracking-tightest"
                  style={{
                    color: colors.ring,
                    letterSpacing: "-0.04em",
                    fontSize: "clamp(48px, 6vw, 80px)",
                    wordBreak: "break-word",
                  }}
                >
                  M$ {sc.total.toLocaleString("es-CL")}
                </div>
                <div className="text-[16px] text-slate-500 mt-2">millones</div>
                <p className="mt-6 text-[16px] text-slate-700 leading-relaxed max-w-xl">
                  {sc.descripcion}
                </p>
                <div className="mt-8 space-y-2">
                  {sc.items.map((item, i) => (
                    <div
                      key={item.concepto}
                      className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{ background: colors.fills[i % colors.fills.length] }} />
                        <span className="text-[14px] text-slate-700">{item.concepto}</span>
                      </div>
                      <span className="text-[14px] font-medium text-ink tabular">
                        M$ {item.monto.toLocaleString("es-CL")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="h-[400px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sc.items}
                      dataKey="monto"
                      nameKey="concepto"
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={150}
                      paddingAngle={2}
                      animationBegin={0}
                      animationDuration={800}
                    >
                      {sc.items.map((_, i) => (
                        <Cell key={i} fill={colors.fills[i % colors.fills.length]} stroke="#fff" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v: any) => `M$ ${v.toLocaleString("es-CL")} MM`}
                      contentStyle={{
                        background: "#fff",
                        border: "1px solid #e8e8ed",
                        borderRadius: 12,
                        fontSize: 12,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                    Total exposición
                  </div>
                  <div className="text-[28px] font-display font-bold text-ink tabular mt-1">
                    M$ {sc.total.toLocaleString("es-CL")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom callout */}
        <Reveal delay={200}>
          <div className="mt-8 card-dark p-8 lg:p-10 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div>
              <div className="text-[12px] uppercase tracking-[0.16em] text-accent-yellow mb-3 font-medium">
                Gap de provisión
              </div>
              <div className="text-[24px] lg:text-[32px] font-display font-medium leading-tight tracking-tight max-w-2xl">
                Provisión actual <span className="text-white font-bold tabular">M$ 7.355 MM</span>{" "}
                cubre <span className="text-accent-red font-bold">&lt;10%</span> del escenario base.
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[12px] uppercase tracking-wider text-slate-400 mb-2">
                Patrimonio neto 2024
              </div>
              <div className="text-[40px] font-display font-bold leading-none tabular text-accent-red">
                −M$1,02B
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
