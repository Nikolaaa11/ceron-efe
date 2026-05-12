"use client";

import { Reveal } from "./Reveal";
import { ANOMALIAS, EFE_CENTRAL_RESULTADO, PASAJEROS } from "@/data/forensic";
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
  LineChart,
  Line,
  Legend,
} from "recharts";

function PaxTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-lg text-[12px] tabular">
      <div className="font-medium text-ink mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} style={{ color: p.color }}>
          {p.name}: {p.value} M pax
        </div>
      ))}
    </div>
  );
}

export default function AnomaliasSection() {
  return (
    <section id="anomalias" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-orange)" }}>
            Donde sí aparece el evento
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            El segmento EFE Central pasó de utilidad a pérdida.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            En el semestre del accidente, el corredor Santiago-Chillán pasó de utilidad
            de M$42 MM a pérdida de M$2.158 MM. Una reversión total de −5.214%.
            Anualizado, la pérdida llegó a M$8.808 MM en 2024.
          </p>
        </Reveal>

        {/* EFE Central */}
        <div className="mt-16 grid lg:grid-cols-2 gap-6">
          <Reveal>
            <div className="card p-7">
              <div className="text-[13px] text-slate-500 mb-1">EFE Central · Resultado semestral / anual</div>
              <div className="text-[15px] text-ink font-medium mb-6">M$ millones</div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={EFE_CENTRAL_RESULTADO} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                    <CartesianGrid stroke="#e8e8ed" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="periodo" tick={{ fontSize: 12, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <ReferenceLine y={0} stroke="#86868b" />
                    <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
                      {EFE_CENTRAL_RESULTADO.map((d, i) => (
                        <Cell key={i} fill={d.valor >= 0 ? "#34c759" : "#ff3b30"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="card p-7">
              <div className="text-[13px] text-slate-500 mb-1">Pasajeros movilizados</div>
              <div className="text-[15px] text-ink font-medium mb-6">EFE Central vs EFE Valparaíso (millones)</div>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={PASAJEROS} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
                    <CartesianGrid stroke="#e8e8ed" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="periodo" tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#86868b" }} axisLine={false} tickLine={false} />
                    <Tooltip content={<PaxTooltip />} />
                    <Legend verticalAlign="top" height={28} iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="central" name="EFE Central" stroke="#1d1d1f" strokeWidth={2.5} dot={{ r: 4 }} />
                    <Line type="monotone" dataKey="valparaiso" name="EFE Valparaíso" stroke="#ffcc00" strokeWidth={2.5} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Gap callout */}
        <Reveal delay={200}>
          <div className="mt-8 card p-7 lg:p-9 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div>
              <div className="eyebrow-muted mb-2">Brecha de crecimiento post-accidente</div>
              <div className="text-[28px] font-display font-semibold text-ink tracking-tight">
                Valparaíso crece +13-15% anual.{" "}
                <span className="text-gradient-red">Central, solo +5-7%.</span>
              </div>
            </div>
            <div className="md:text-right">
              <div className="text-[64px] font-display font-bold leading-none tabular text-ink">
                ≈8pp
              </div>
              <div className="text-[12px] text-slate-500 mt-1">
                Inferencia: efecto residual del accidente sobre la reputación del corredor
              </div>
            </div>
          </div>
        </Reveal>

        {/* Anomalías grid */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-[28px] font-display font-semibold text-ink tracking-tight mb-3">
              Cifras que aparecen y desaparecen sin explicación
            </h3>
            <p className="text-[16px] text-slate-600 max-w-3xl mb-10">
              Cuatro anomalías financieras detectadas en las notas explicativas que no
              tienen desglose ni justificación, y cuyo timing coincide con el accidente.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANOMALIAS.map((a, i) => (
              <Reveal key={a.titulo} delay={i * 80}>
                <div className="card p-7 h-full">
                  <div className="text-[12px] uppercase tracking-wider text-slate-500 font-medium mb-3">
                    {a.titulo}
                  </div>
                  <div className="text-[36px] lg:text-[42px] font-display font-bold text-gradient-red leading-none tabular">
                    {a.valor}
                  </div>
                  <div className="text-[14px] text-slate-700 mt-4 leading-relaxed">
                    {a.desc}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
