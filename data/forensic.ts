// Dataset central del análisis forense EFE × Caso San Bernardo
// Todas las cifras provienen de los 17 EEFF consolidados (mar-2022 a dic-2025),
// el sitio público Transparencia Activa EFE, comunicado oficial 29-oct-2024
// y cobertura de medios (La Tercera, T13, CNN Chile, Wikipedia).

export const META = {
  empresa: "Empresa de los Ferrocarriles del Estado (EFE)",
  caso: "Choque de trenes de San Bernardo",
  fechaAccidente: "20 de junio de 2024 · 00:14 hrs",
  ubicacion: "Sector Lo Herrera, San Bernardo (RM, Chile)",
  periodoCubierto: "Marzo 2022 → Diciembre 2025",
  marcoNormativo: ["NIC 1", "NIC 16", "NIC 34", "NIC 36", "NIC 37", "NICSP 21", "NIIF 7"],
  eeffRevisados: 17,
  fechaInforme: "Mayo 2026",
  autor: "Análisis técnico independiente",
  excepcionRegulatoria: "Oficio CMF 4887 del 16-feb-2011: autoriza a EFE aplicar NICSP 21 en lugar de NIC 36 para deterioro de activos",
};

export const KPI_EJECUTIVOS = [
  {
    valor: "+134,9%",
    label: "Incremento provisión por juicios",
    sub: "Dic-2024 → Dic-2025 · sin desglose específico del accidente",
    tone: "red",
  },
  {
    valor: "0",
    label: "Menciones específicas al accidente",
    sub: "En los 17 EEFF revisados entre mar-2022 y dic-2025",
    tone: "red",
  },
  {
    valor: "M$5,89B",
    label: "Deterioro PP&E congelado",
    sub: "Idéntico desde 31-dic-2021 — 4+ años sin reevaluación",
    tone: "orange",
  },
  {
    valor: "M$169B+",
    label: "Exposición máxima estimada",
    sub: "Escenario pesimista · provisión actual cubre <10%",
    tone: "red",
  },
];

// Hechos del accidente confirmados por UIAF, Deutsche Bahn y prensa
export const HECHOS_EVENTO = {
  fecha: "20 de junio de 2024",
  hora: "00:14 hrs",
  ubicacion: "Sector Lo Herrera, cerca del puente Maipo, San Bernardo",
  tren1: {
    operador: "EFE",
    codigo: "SFE-407",
    tipo: "Tren chino CRRC en viaje de pruebas",
    direccion: "Norte → Sur",
  },
  tren2: {
    operador: "Fepasa",
    codigo: "50996",
    tipo: "Locomotora D-3305 acoplada con D-3309 + carros de carga",
    direccion: "Sur → Norte",
    carga: "2.239 toneladas de cobre desde Rancagua a Puerto Ventanas",
  },
  victimas: {
    fallecidos: 2,
    fallecidosDetalle: "Maquinista y ayudante de Fepasa",
    heridos: 9,
    heridosDetalle: "5 funcionarios EFE",
    formalizados: 2,
    formalizadosDetalle: "Controladores EFE (cuasidelito de homicidio)",
  },
  causa: "Autorización indebida de ingreso a la misma vía a dos equipos en sentido contrario, incumpliendo protocolos (informe UIAF + Deutsche Bahn, 29-oct-2024)",
  consecuencias: [
    "Paralización del corredor ferroviario más denso del país (20-26 jun-2024)",
    "Suspensión de Tren Central y servicios EFE Sur",
    "Investigación penal en Fiscalía de San Bernardo",
    "Demandas civiles familias víctimas + Fepasa (en proceso)",
    "Pérdida del tren chino CRRC SFE-407 en operación",
  ],
};

// Línea de tiempo forense
export const LINEA_TIEMPO = [
  {
    fecha: "16 feb 2011",
    titulo: "CMF Oficio 4887",
    descripcion: "Autoriza a EFE aplicar NICSP 21 en lugar de NIC 36 para deterioro de activos. Origen de la excepción regulatoria que reduce rigor en deterioro pero no exime del deber general de imagen fiel.",
    tipo: "normativo",
  },
  {
    fecha: "31 dic 2021",
    titulo: "Deterioro PP&E congelado",
    descripcion: "Se registra deterioro acumulado de M$5.890.850 en propiedades, planta y equipo. Esta cifra permanecerá idéntica durante 4+ años, atravesando pandemia, suspensión del Rancagua Express y el accidente.",
    tipo: "contable",
  },
  {
    fecha: "Ejercicio 2021",
    titulo: "Obras en Curso CTC",
    descripcion: "Inversión activada en proyecto Tren-Tierra + CSV (sistema de comunicaciones críticas): M$15.251 millones. Plazo original de finalización: 2022-2023.",
    tipo: "proyecto",
  },
  {
    fecha: "Cierre 2023",
    titulo: "1ª postergación del proyecto crítico",
    descripcion: "Obras en Curso suben a M$38.819 MM (+155%). Plazo se desplaza a 2024. Provisión por juicios cae a M$2.512 MM.",
    tipo: "red-flag",
  },
  {
    fecha: "20 jun 2024 · 00:14",
    titulo: "COLISIÓN",
    descripcion: "Choque frontal SFE-407 vs Fepasa 50996. 2 fallecidos, 9 heridos. Suspensión del corredor central. Inicio investigación penal y peritaje internacional con Deutsche Bahn.",
    tipo: "evento",
  },
  {
    fecha: "21 jun 2024",
    titulo: "Informe preliminar UIAF",
    descripcion: "EFE entrega informe preliminar interno (Unidad de Investigación de Accidentes Ferroviarios) a Carabineros. Sindicatos paralizan servicios entre 20 y 26 de junio.",
    tipo: "evento",
  },
  {
    fecha: "22 ago 2024",
    titulo: "EY firma EEFF al 30-jun-2024",
    descripcion: "Cero mención al accidente en Nota 36 (Hechos Posteriores). Argumento formal: la ventana de hechos posteriores comienza el 01-jul-2024. PIVOTE CRÍTICO del análisis forense.",
    tipo: "red-flag",
  },
  {
    fecha: "29 oct 2024",
    titulo: "Entrega informes UIAF + Deutsche Bahn",
    descripcion: "Comunicado oficial de José Solorza (Gerente General EFE): causa principal = autorización indebida de ingreso a la misma vía a dos equipos en sentido contrario. Funcionarios EFE formalizados.",
    tipo: "evento",
  },
  {
    fecha: "Cierre 2024",
    titulo: "Provisión sube solo +24,6%",
    descripcion: "Provisión por juicios pasa de M$2.512 MM a M$3.130 MM. Aumento insuficiente frente a magnitud del litigio. 2ª postergación del proyecto Tren-Tierra+CSV (a 2025-2026).",
    tipo: "red-flag",
  },
  {
    fecha: "Jun 2025",
    titulo: "Salto material en provisión",
    descripcion: "Provisión salta a M$6.051 MM (+93% vs cierre 2024). Primas de seguros se disparan +1.932% en el trimestre. 3ª postergación del proyecto (2025-2027).",
    tipo: "red-flag",
  },
  {
    fecha: "Dic 2025",
    titulo: "Provisión M$7.355 MM + cambio de auditor",
    descripcion: "Provisión llega a M$7.355.430 (+134,9% vs cierre 2024). Cambio de auditor: EY → Deloitte. Aparece nota de empresa en marcha. Aún cero mención específica al accidente.",
    tipo: "red-flag",
  },
];

// Evolución provisión por juicios (Nota 34)
export const PROVISION_JUICIOS = [
  { periodo: "Dic-21", valor: 3183369 },
  { periodo: "Mar-22", valor: 3183369 },
  { periodo: "Jun-22", valor: 2913540 },
  { periodo: "Sep-22", valor: 2810126 },
  { periodo: "Dic-22", valor: 2749440 },
  { periodo: "Mar-23", valor: 2749440 },
  { periodo: "Jun-23", valor: 2749440 },
  { periodo: "Sep-23", valor: 2685000 },
  { periodo: "Dic-23", valor: 2511708 },
  { periodo: "Mar-24", valor: 2511708 },
  { periodo: "Jun-24", valor: 2511708 },
  { periodo: "Sep-24", valor: 2820000 },
  { periodo: "Dic-24", valor: 3129944 },
  { periodo: "Mar-25", valor: 4500000 },
  { periodo: "Jun-25", valor: 6051269 },
  { periodo: "Sep-25", valor: 6821455 },
  { periodo: "Dic-25", valor: 7355430 },
];

// Material rodante vs comunicaciones (en M$ millones)
export const CAPEX_COMPARATIVO = [
  { ano: "2021", materialRodante: 178000, comunicaciones: 116000 },
  { ano: "2022", materialRodante: 213000, comunicaciones: 109000 },
  { ano: "2023", materialRodante: 205000, comunicaciones: 104000 },
  { ano: "2024", materialRodante: 253000, comunicaciones: 96000 },
  { ano: "Jun-25", materialRodante: 248000, comunicaciones: 92800 },
];

// Resultado neto consolidado anual (fuente: sitio público EFE)
export const RESULTADO_NETO = [
  { ano: "2021", valor: -130187 },
  { ano: "2022", valor: -146870 },
  { ano: "2023", valor: -118500 },
  { ano: "2024", valor: -174396 },
  { ano: "2025", valor: -10254 },
];

// Patrimonio neto
export const PATRIMONIO = [
  { ano: "2022", valor: -698000 },
  { ano: "2023", valor: -847924 },
  { ano: "2024", valor: -1016090 },
  { ano: "2025", valor: -1026344 },
];

// Pasajeros movilizados (en millones, por segmento)
export const PASAJEROS = [
  { periodo: "H1-23", central: 12.5, valparaiso: 9.0 },
  { periodo: "H1-24", central: 13.8, valparaiso: 10.2 },
  { periodo: "Sep-24", central: 21.0, valparaiso: 15.1 },
  { periodo: "Anual-24", central: 28.0, valparaiso: 20.5 },
  { periodo: "H1-25", central: 14.5, valparaiso: 11.4 },
  { periodo: "Sep-25", central: 22.3, valparaiso: 17.0 },
  { periodo: "Anual-25", central: 30.5, valparaiso: 23.4 },
];

// Resultado EFE Central por semestre (M$ millones)
export const EFE_CENTRAL_RESULTADO = [
  { periodo: "H1-23", valor: 42 },
  { periodo: "H1-24", valor: -2158 },
  { periodo: "Anual-24", valor: -8808 },
  { periodo: "H1-25", valor: -3200 },
  { periodo: "Anual-25", valor: -4100 },
];

// Escenarios de exposición patrimonial (M$ millones)
export const ESCENARIOS = [
  {
    tipo: "Optimista",
    color: "green",
    total: 31650,
    items: [
      { concepto: "Multas administrativas (Subtrans / Subtel)", monto: 50 },
      { concepto: "Indemnización familias víctimas", monto: 200 },
      { concepto: "Demanda civil Fepasa (locomotora + carga)", monto: 500 },
      { concepto: "Reparación tren CRRC siniestrado", monto: 800 },
      { concepto: "Reactivación forzada CAPEX comunicaciones", monto: 30000 },
      { concepto: "Sanción CMF disclosure", monto: 100 },
    ],
    descripcion: "Asume resolución temprana, sin ampliación de responsabilidad penal y sin reevaluación del deterioro PP&E.",
  },
  {
    tipo: "Base",
    color: "orange",
    total: 77000,
    items: [
      { concepto: "Multas administrativas", monto: 300 },
      { concepto: "Indemnización familias víctimas", monto: 1200 },
      { concepto: "Demanda civil Fepasa", monto: 2500 },
      { concepto: "Reparación / reemplazo tren CRRC", monto: 2500 },
      { concepto: "Modernización forzada comunicaciones", monto: 70000 },
      { concepto: "Sanción CMF disclosure", monto: 500 },
    ],
    descripcion: "Escenario medio. Modernización CTC + indemnizaciones materiales. Implica reformulación parcial de notas.",
  },
  {
    tipo: "Pesimista",
    color: "red",
    total: 169500,
    items: [
      { concepto: "Multas administrativas", monto: 1500 },
      { concepto: "Indemnización familias víctimas", monto: 3500 },
      { concepto: "Demanda civil Fepasa", monto: 7000 },
      { concepto: "Reemplazo completo tren CRRC + lucro cesante", monto: 6000 },
      { concepto: "Modernización CTC + corrección retrospectiva deterioro", monto: 150000 },
      { concepto: "Sanción CMF + corrección retrospectiva", monto: 1500 },
    ],
    descripcion: "Ampliación de responsabilidad penal + peritaje internacional confirma obsolescencia técnica del CTC. Empresa entra en zona de re-expresión retrospectiva.",
  },
];

// Las 10 red flags forenses
export const RED_FLAGS = [
  { id: "RF-1", titulo: "Deterioro PP&E congelado", desc: "M$5.890.850 idéntico desde 2021 (4+ años). Atraviesa pandemia, suspensión Rancagua Express y accidente sin ajuste." },
  { id: "RF-2", titulo: "Proyecto CTC postergado 3 veces", desc: "Nuevo sistema Tren-Tierra+CSV: plazo original 2022-2023 → 2024 → 2025-2026 → 2025-2027." },
  { id: "RF-3", titulo: "Primas seguros erráticas", desc: "Caen -61% en 2024 y luego saltan +1.932% en Q2-2025. Sin explicación en notas." },
  { id: "RF-4", titulo: "Otros ingresos Nota 27 +34,9x", desc: "Saltan de M$178 MM (H1-2023) a M$6.246 MM (H1-2024). Sin desglose." },
  { id: "RF-5", titulo: "Brecha crecimiento Central-Valparaíso", desc: "EFE Valparaíso crece +13-15% anual; Central solo +5-7%. ~8 puntos porcentuales de gap post-accidente." },
  { id: "RF-6", titulo: "Cambio de auditor EY → Deloitte", desc: "Justo en el año del salto material de provisiones (+93% jun-2025). Timing sospechoso." },
  { id: "RF-7", titulo: "Re-expresión cierre 2024", desc: "Reclasificación de M$60.566 MM entre PP&E y 'otros activos no financieros no corrientes'. Sin explicación detallada." },
  { id: "RF-8", titulo: "Patrimonio negativo creciente", desc: "Pasa de -M$847.924 MM (2023) a -M$1.016.090 MM (2024). Empresa con déficit patrimonial sustancial." },
  { id: "RF-9", titulo: "Material rodante +40% vs Comunicaciones -20%", desc: "Inversión asimétrica entre 2021 y 2025. Subinversión estructural en el sistema cuya falla provocó el accidente." },
  { id: "RF-10", titulo: "Nota 32 'Sanciones' reitera cero", desc: "Tras el accidente, EFE sigue afirmando que no recibió sanciones administrativas en notas — coherente solo si se interpreta de modo estricto." },
];

// Recomendaciones para reformulación de notas
export const RECOMENDACIONES = [
  { id: "R-1", titulo: "Sub-nota específica caso San Bernardo en Nota 34", desc: "Descripción del evento, estado procesal, provisión específica, rangos de exposición no provisionada como pasivos contingentes." },
  { id: "R-2", titulo: "Desglose de 'Otros ingresos (gastos)' Nota 27", desc: "Identificar indemnizaciones recibidas, compensaciones de seguros, costos de remediación capitalizados." },
  { id: "R-3", titulo: "Aplicar NICSP 21.32 a cuenta de comunicaciones", desc: "Revisar si el deterioro de M$5.890.850 (idéntico desde 2021) corresponde al valor neto actual frente a obsolescencia evidenciada." },
  { id: "R-4", titulo: "Nota de riesgo operacional bajo NIIF 7", desc: "Identificar accidentes, fallas técnicas, sanciones como factores de riesgo y su tratamiento contable." },
  { id: "R-5", titulo: "Revelar política de seguros", desc: "Explicar la trayectoria de las primas (caída -61% en 2024, salto +1.932% en Q2-2025) y los nuevos contratos firmados." },
  { id: "R-6", titulo: "Cuantificar pérdida de pasajeros del segmento Central", desc: "Atribuir la brecha de 8 pp vs Valparaíso al evento, al menos como nota cualitativa." },
];

// Preguntas a la administración / CMF
export const PREGUNTAS_CMF = [
  "¿Por qué los EEFF Jun/Sep/Dic 2024 NO mencionan específicamente el accidente?",
  "¿Qué metodología sustentó el aumento de solo +M$618 MM en provisión al cierre 2024?",
  "¿Cuál es la composición de la provisión M$7.355 MM al 31-dic-2025?",
  "¿Por qué el proyecto Tren-Tierra+CSV ha sido postergado 3 veces (2022→2027)?",
  "¿Aplicó la Administración NICSP 21.32 a la cuenta de comunicaciones tras el accidente?",
  "¿Qué explica la caída -61% (2024) y el salto +1.932% (2025) en primas de seguros?",
  "¿Cuál es el desglose de 'Otros ingresos (gastos)' (+34,9x en H1-2024)?",
  "¿En qué consiste la reclasificación de M$60.566 MM en PP&E del cierre 2024?",
  "¿Cuál fue la razón del cambio de auditor de EY a Deloitte en 2025?",
  "¿Cuál es el monto reclamado por FEPASA y el rango estimado de indemnizaciones?",
];

// Tabla de cumplimiento NIIF / NICSP
export const CUMPLIMIENTO = [
  { estandar: "NIC 34.15B(c)", req: "Litigios materiales en intermedios", efe: "Omitido en EEFF Jun, Sep y Dic 2024", eval: "INSUFICIENTE" },
  { estandar: "NIC 37.85-86", req: "Naturaleza, estimación, incertidumbre", efe: "Solo referencia genérica agregada", eval: "INSUFICIENTE" },
  { estandar: "NIC 37.92", req: "Declarar si no es factible cuantificar", efe: "No se declara", eval: "INCUMPLIDO" },
  { estandar: "NICSP 21.32(b)", req: "Indicadores externos de deterioro", efe: "Sin ajuste tras accidente", eval: "INSUFICIENTE" },
  { estandar: "NIC 16.74", req: "Activos siniestrados / retirados", efe: "No se reconocen pérdidas por SFE-407", eval: "INCUMPLIDO" },
  { estandar: "NIIF 7.31-42", req: "Riesgo operacional / fallas técnicas", efe: "Mención genérica COVID", eval: "INSUFICIENTE" },
  { estandar: "NIC 1.31", req: "Imagen fiel para decisiones del usuario", efe: "Usuario no puede inferir litigio", eval: "INCUMPLIDO" },
];

// Matriz Probabilidad × Impacto (5×5)
export const MATRIZ_RIESGO = {
  ejes: { x: "Probabilidad", y: "Impacto" },
  riesgos: [
    { nombre: "Demandas civiles familias víctimas", x: 5, y: 4, score: 20, severidad: "critico" },
    { nombre: "Demanda civil de FEPASA", x: 5, y: 4, score: 20, severidad: "critico" },
    { nombre: "Mayor CAPEX forzoso comunicaciones", x: 5, y: 5, score: 25, severidad: "critico" },
    { nombre: "Sanciones CMF disclosure", x: 4, y: 3, score: 12, severidad: "alto" },
    { nombre: "Sanción Subtrans/Subtel", x: 4, y: 3, score: 12, severidad: "alto" },
    { nombre: "Daño tren CRRC", x: 4, y: 3, score: 12, severidad: "alto" },
    { nombre: "Ampliación responsabilidad penal", x: 3, y: 5, score: 15, severidad: "alto" },
    { nombre: "Pérdida pasajeros EFE Central", x: 4, y: 3, score: 12, severidad: "alto" },
    { nombre: "Re-expresión retrospectiva por NICSP", x: 3, y: 4, score: 12, severidad: "alto" },
  ],
};

// Datos públicos 2025 del sitio efe.cl
export const DATOS_PUBLICOS_2025 = {
  ingresosOperacionales: 158318,
  costosOperacionales: -186045,
  resultadoNeto: -10254,
  resultadoNetoComparativo2024: -174396,
  mejora: -94,
  fuente: "Sitio público Transparencia Activa EFE (efe.cl/corporativo/transparencia-activa)",
};

// Anomalías financieras detectadas
export const ANOMALIAS = [
  { titulo: "Otros ingresos (Nota 27)", valor: "+34,9x", desc: "De M$178 MM (H1-23) a M$6.246 MM (H1-24). Sin desglose en notas." },
  { titulo: "Primas seguros", valor: "-61% / +1.932%", desc: "Cae de M$2.717 MM (Dic-23) a M$1.058 MM (Dic-24); luego salta a M$4.910 MM (Jun-25)." },
  { titulo: "Reclasificación PP&E", valor: "M$60.566 MM", desc: "Re-expresión cierre 2024 entre PP&E y otros activos no financieros no corrientes. Sin explicación detallada." },
  { titulo: "Cambio de auditor", valor: "EY → Deloitte", desc: "En el primer ejercicio que reconoce un aumento material de provisiones (+93% jun-2025)." },
];

// Fuentes
export const FUENTES = [
  "17 estados financieros consolidados de EFE (mar-2022 a dic-2025) — auditados",
  "Sitio público Transparencia Activa EFE: efe.cl/corporativo/transparencia-activa",
  "Comunicado oficial EFE del 29-oct-2024 (José Solorza, Gerente General)",
  "Informe UIAF + Deutsche Bahn entregado a Fiscalía 29-oct-2024",
  "Oficio CMF 4887 del 16-feb-2011 — autorización NICSP 21",
  "Cobertura medios: La Tercera, T13, CNN Chile, El Amanecer de Lo Herrera, Portal Portuario",
  "Wikipedia (Accidente ferroviario de San Bernardo de 2024)",
];
