"use client";

import { Reveal } from "./Reveal";
import { ArrowDown, FileText } from "lucide-react";
import { META } from "@/data/forensic";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
      {/* Background pattern sutil */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,113,227,0.06), transparent 60%), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(255,59,48,0.04), transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Reveal>
          <p className="eyebrow mb-6">Análisis forense · {META.fechaInforme}</p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="headline-xl font-display max-w-5xl">
            El usuario externo no puede{" "}
            <span className="text-gradient-red">inferir el caso</span>{" "}
            de la lectura de los EEFF.
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="lead mt-8 max-w-3xl">
            Cumplimiento <span className="font-medium text-ink">formal</span> sí.{" "}
            Cumplimiento <span className="font-medium text-ink">sustantivo</span>, no.
            Una revisión de {META.eeffRevisados} estados financieros consolidados de{" "}
            EFE Chile entre {META.periodoCubierto.split(" → ")[0]} y{" "}
            {META.periodoCubierto.split(" → ")[1]} a la luz del choque ferroviario de{" "}
            San Bernardo del 20 de junio de 2024.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-12 flex flex-wrap gap-3">
            <a href="#evento" className="btn btn-primary">
              Ver el caso <ArrowDown size={16} />
            </a>
            <a href="#descargas" className="btn btn-ghost">
              <FileText size={16} /> Descargar informe
            </a>
          </div>
        </Reveal>

        {/* Tarjeta meta */}
        <Reveal delay={480}>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-100 rounded-2xl overflow-hidden border border-slate-100">
            {[
              { l: "Período cubierto", v: META.periodoCubierto },
              { l: "EEFF revisados", v: `${META.eeffRevisados} consolidados` },
              { l: "Estándares revisados", v: META.marcoNormativo.length + " normas" },
              { l: "Fecha del informe", v: META.fechaInforme },
            ].map((m) => (
              <div key={m.l} className="bg-white p-6">
                <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 font-medium mb-2">
                  {m.l}
                </div>
                <div className="text-[15px] text-ink font-medium tabular">{m.v}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
