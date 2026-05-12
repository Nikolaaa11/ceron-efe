"use client";

import { Reveal } from "./Reveal";
import { PROVISION_JUICIOS } from "@/data/forensic";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Cell,
} from "recharts";

const ACCIDENTE_INDEX = PROVISION_JUICIOS.findIndex((p) => p.periodo === "Jun-24");

function formatMM(v: number) {
  return `M$ ${(v / 1000).toFixed(0)}K`;
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-lg text-[12px] tabular">
      <div className="font-medium text-ink">{d.periodo}</div>
      <div className="text-slate-500">M$ {d.valor.toLocaleString("es-CL")}</div>
    </div>
  );
}

export default function ProvisionSection() {
  const max = Math.max(...PROVISION_JUICIOS.map((d) => d.valor));
  const ultimo = PROVISION_JUICIOS[PROVISION_JUICIOS.length - 1].valor;
  const dic2024 = PROVISION_JUICIOS.find((p) => p.periodo === "Dic-24")?.valor || 0;
  // Valor reportado en el informe forense
  const variacionPct = "134,9";

  return (
    <section id="provision" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-4" style={{ color: "var(--accent-orange)" }}>
            NIC 37 · Provisiones
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="headline-lg font-display max-w-4xl">
            El reconocimiento{" "}
            <span className="italic font-display" style={{ fontFamily: "'New York', serif" }}>
              tardío y silencioso.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="lead mt-6 max-w-3xl">
            La provisión por juicios subió{" "}
            <span className="text-ink font-medium tabular">
              +{variacionPct}%
            </span>{" "}
            en un solo año sin que ninguna nota explicativa mencione específicamente el
            accidente. La cita literal de la Nota 34 dice: &ldquo;juicios relacionados
            con multas, accidentes y materias laborales&rdquo; — una agregación que
            invisibiliza San Bernardo dentro del conjunto.
          </p>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {/* Gráfico */}
          <Reveal className="lg:col-span-2">
            <div className="card p-6 lg:p-8">
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <div className="text-[13px] text-slate-500 mb-1">
                    Provisión por juicios (M$)
                  </div>
                  <div className="text-[15px] text-ink font-medium">
                    17 cierres: Dic-2021 → Dic-2025
                  </div>
                </div>
                <div className="text-[11px] text-slate-400 hidden md:block">
                  Fuente: Nota 34 EEFF consolidados
                </div>
              </div>
              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={PROVISION_JUICIOS} margin={{ top: 10, right: 8, left: 8, bottom: 10 }}>
                    <CartesianGrid stroke="#e8e8ed" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="periodo"
                      tick={{ fontSize: 11, fill: "#86868b" }}
                      axisLine={false}
                      tickLine={false}
                      interval={0}
                      angle={-45}
                      textAnchor="end"
                      height={56}
                    />
                    <YAxis
                      tickFormatter={formatMM}
                      tick={{ fontSize: 11, fill: "#86868b" }}
                      axisLine={false}
                      tickLine={false}
                      width={56}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,0,0,0.03)" }} />
                    <ReferenceLine
                      x="Jun-24"
                      stroke="#ff3b30"
                      strokeDasharray="4 4"
                      label={{
                        value: "Accidente",
                        position: "top",
                        fill: "#ff3b30",
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    />
                    <Bar dataKey="valor" radius={[6, 6, 0, 0]}>
                      {PROVISION_JUICIOS.map((d, i) => (
                        <Cell
                          key={i}
                          fill={
                            i > ACCIDENTE_INDEX ? "#ff9500" : i === ACCIDENTE_INDEX ? "#ff3b30" : "#1d1d1f"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>

          {/* Stats laterales */}
          <Reveal delay={150}>
            <div className="flex flex-col gap-4 h-full">
              <div className="card p-7 flex-1">
                <div className="text-[12px] uppercase tracking-wider text-slate-500 font-medium mb-3">
                  Incremento absoluto
                </div>
                <div className="text-[32px] lg:text-[36px] font-display font-bold text-gradient-red leading-none tabular tracking-tight">
                  +M$4.225 MM
                </div>
                <div className="text-[13px] text-slate-600 mt-3 leading-relaxed">
                  Entre cierre 2024 y cierre 2025. Sin desglose ni explicación en notas.
                </div>
              </div>
              <div className="card p-7 flex-1">
                <div className="text-[12px] uppercase tracking-wider text-slate-500 font-medium mb-3">
                  Menciones específicas
                </div>
                <div className="text-[36px] font-display font-bold text-ink leading-none tabular">
                  0
                </div>
                <div className="text-[13px] text-slate-600 mt-3 leading-relaxed">
                  Ningún EEFF jun/sep/dic-2024 ni 2025 menciona el accidente, fallecidos,
                  formalización penal ni peritaje internacional.
                </div>
              </div>
              <div className="card p-7 flex-1">
                <div className="text-[12px] uppercase tracking-wider text-slate-500 font-medium mb-3">
                  Cobertura vs base
                </div>
                <div className="text-[36px] font-display font-bold leading-none tabular" style={{ color: "var(--accent-orange)" }}>
                  &lt;10%
                </div>
                <div className="text-[13px] text-slate-600 mt-3 leading-relaxed">
                  La provisión actual cubre menos del 10% del escenario base estimado
                  de exposición (M$77.000 MM).
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Pivote NIC 34 */}
        <Reveal delay={200}>
          <div className="mt-16 grid lg:grid-cols-2 gap-6">
            <div className="card p-8" style={{ borderColor: "#ffb8b3" }}>
              <div className="pill pill-red mb-4">Lo que EFE dijo</div>
              <h3 className="text-[20px] font-display font-semibold text-ink mb-4 tracking-tight">
                Nota 36, EEFF Jun-2024 (firmado 22-ago-2024)
              </h3>
              <p className="text-[14px] text-slate-700 leading-relaxed italic">
                &ldquo;Entre el 01 de julio de 2024 y la fecha de emisión de los presentes
                estados financieros consolidados, no han ocurrido hechos posteriores que
                pudieran tener un efecto significativo en las cifras en ellos presentadas,
                ni en la situación económica y financiera...&rdquo;
              </p>
              <div className="hairline my-5" />
              <p className="text-[14px] text-slate-600 leading-relaxed">
                Formalmente correcto: el accidente ocurrió el 20-jun-2024, dentro del
                período intermedio, no en la ventana de hechos posteriores. Pero la cita
                evita reconocer un evento material ocurrido en el período.
              </p>
            </div>
            <div className="card p-8" style={{ borderColor: "#b3e3c5" }}>
              <div className="pill pill-green mb-4">Lo que NIC 34 exige</div>
              <h3 className="text-[20px] font-display font-semibold text-ink mb-4 tracking-tight">
                NIC 34.15B(c) y 15B(g)
              </h3>
              <ul className="space-y-3 text-[14px] text-slate-700 leading-relaxed">
                <li className="flex gap-2.5">
                  <span className="text-accent-green font-bold select-none">→</span>
                  Revelar en EEFF intermedios litigios, deterioros y reconocimiento de
                  pérdidas materiales del período.
                </li>
                <li className="flex gap-2.5">
                  <span className="text-accent-green font-bold select-none">→</span>
                  Materialidad cualitativa: 2 fallecidos, suspensión del corredor más
                  denso del país, formalización penal, peritaje internacional con Deutsche Bahn.
                </li>
                <li className="flex gap-2.5">
                  <span className="text-accent-green font-bold select-none">→</span>
                  <span>
                    <span className="font-medium">Veredicto:</span> omisión = falla material
                    de revelación. Imagen fiel no cumplida.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
