"use client";

import { Reveal } from "./Reveal";
import { RECOMENDACIONES, PREGUNTAS_CMF, FUENTES, META } from "@/data/forensic";
import { ArrowUpRight, Download, FileText, HelpCircle } from "lucide-react";

export default function RecomendacionesSection() {
  return (
    <>
      <section id="recomendaciones" className="py-24 lg:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow mb-4" style={{ color: "var(--accent-blue)" }}>
              Sección 6 · Acciones concretas
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-lg font-display max-w-4xl">
              Seis acciones para devolver imagen fiel.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="lead mt-6 max-w-3xl">
              Las recomendaciones se centran en reformulación de notas, no en re-expresión
              de cifras. El usuario externo debe poder inferir el caso de la lectura de los
              EEFF — esa es la prueba de NIC 1.31.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-4">
            {RECOMENDACIONES.map((r, i) => (
              <Reveal key={r.id} delay={(i % 2) * 80}>
                <div className="card p-7 h-full group hover:border-accent-blue/30">
                  <div className="flex items-start gap-5">
                    <div className="shrink-0">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-[13px] font-mono font-semibold tabular text-white"
                        style={{ background: "#0071e3" }}
                      >
                        {r.id}
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[17px] font-display font-semibold text-ink mb-2 tracking-tight leading-snug flex items-start justify-between gap-2">
                        <span>{r.titulo}</span>
                        <ArrowUpRight
                          size={18}
                          className="text-slate-300 group-hover:text-accent-blue transition-colors shrink-0 mt-0.5"
                        />
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-relaxed">
                        {r.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas a la CMF */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow mb-4" style={{ color: "var(--accent-red)" }}>
              Hacia la CMF
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-lg font-display max-w-4xl">
              Diez preguntas que merecen respuesta.
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="lead mt-6 max-w-3xl">
              Interrogantes que la Comisión para el Mercado Financiero podría formular en una
              eventual inspección de la calidad de los EEFF de EFE entre 2022 y 2025.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-3">
            {PREGUNTAS_CMF.map((p, i) => (
              <Reveal key={i} delay={(i % 2) * 60}>
                <div className="card p-5 flex gap-4 items-start hover:border-slate-300">
                  <HelpCircle size={20} className="text-slate-300 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate-400 font-mono tabular block mb-1">
                      Q{(i + 1).toString().padStart(2, "0")}
                    </span>
                    <p className="text-[14px] text-slate-700 leading-relaxed">{p}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Veredicto integrado */}
      <section className="py-20 lg:py-28 bg-ink text-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[0.18em] text-accent-yellow font-medium mb-6">
              Veredicto integrado
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-lg font-display tracking-tight max-w-4xl mx-auto">
              El tratamiento contable y de revelación no satisface{" "}
              <span style={{ fontFamily: "'New York', serif" }} className="italic">NIC 34, NIC 37 ni NICSP 21.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-[18px] text-slate-300 mt-8 leading-relaxed max-w-3xl mx-auto">
              El usuario externo no puede inferir de su lectura la existencia ni la magnitud
              del litigio. Cumplimiento formal sí; cumplimiento sustantivo, no. Esa es la
              brecha que esta revisión documenta a lo largo de 17 EEFF consolidados.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Footer con fuentes y descargas */}
      <footer id="descargas" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Reveal>
            <p className="eyebrow mb-4">Descargas y fuentes</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="headline-md font-display max-w-3xl">
              Llévate el informe.
            </h2>
          </Reveal>

          <div className="mt-12 grid lg:grid-cols-2 gap-6">
            <Reveal>
              <a
                href="/Informe_Forense_EFE_San_Bernardo.docx"
                download
                className="card p-7 flex items-center gap-5 hover:border-accent-blue/40 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                  <FileText size={26} className="text-accent-blue" />
                </div>
                <div className="flex-1">
                  <div className="text-[16px] font-semibold text-ink tracking-tight">
                    Informe completo (Word)
                  </div>
                  <div className="text-[13px] text-slate-500 mt-1">
                    6 secciones, anexo de tabla maestra 2021-2025, fuentes citadas.
                  </div>
                </div>
                <Download size={18} className="text-slate-300 group-hover:text-accent-blue transition-colors" />
              </a>
            </Reveal>
            <Reveal delay={100}>
              <a
                href="/Informe_Forense_EFE_San_Bernardo.pptx"
                download
                className="card p-7 flex items-center gap-5 hover:border-accent-blue/40 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                  <FileText size={26} className="text-accent-red" />
                </div>
                <div className="flex-1">
                  <div className="text-[16px] font-semibold text-ink tracking-tight">
                    Presentación ejecutiva (PPT)
                  </div>
                  <div className="text-[13px] text-slate-500 mt-1">
                    20 slides ejecutivas con gráficos, escenarios y conclusiones.
                  </div>
                </div>
                <Download size={18} className="text-slate-300 group-hover:text-accent-blue transition-colors" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="mt-16">
              <div className="text-[12px] uppercase tracking-[0.16em] text-slate-400 font-medium mb-6">
                Fuentes utilizadas
              </div>
              <ul className="space-y-2.5 max-w-3xl">
                {FUENTES.map((f, i) => (
                  <li key={i} className="flex gap-3 text-[13px] text-slate-600 leading-relaxed">
                    <span className="text-slate-300 select-none font-mono tabular shrink-0">
                      {(i + 1).toString().padStart(2, "0")}
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-16 pt-10 border-t border-slate-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-[12px] text-slate-500">
                <div>
                  <span className="font-medium text-ink">{META.empresa}</span> · {META.caso} · {META.fechaInforme}
                </div>
                <div>
                  Análisis técnico independiente. Información pública. No constituye asesoría legal.
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </footer>
    </>
  );
}
