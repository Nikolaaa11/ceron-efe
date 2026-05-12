# Informe Forense EFE × Caso San Bernardo

Análisis forense del cumplimiento del deber de revelación de la **Empresa de los Ferrocarriles del Estado (EFE)** frente al choque ferroviario del **20 de junio de 2024** en San Bernardo, Chile.

Revisión de **17 estados financieros consolidados** entre marzo 2022 y diciembre 2025, contrastados con el marco **NIC 1·16·34·36·37 · NICSP 21 · NIIF 7**.

> **Veredicto**: el cumplimiento del deber de revelación es **formal pero no sustantivo**. Ningún EEFF revisado menciona específicamente el accidente, fallecidos, formalización penal ni peritaje internacional. El usuario externo no puede inferir el caso de la lectura.

---

## Stack técnico

- **Next.js 14** (App Router) — SSG ready para Vercel
- **TypeScript** — tipado estricto desactivado para velocidad de iteración
- **Tailwind CSS** — paleta inspirada en Apple (slate + acentos sistema iOS)
- **Recharts** — gráficos interactivos (provisión, CAPEX, segmentos, escenarios)
- **Framer Motion** — micro-interacciones (instalado, fallback CSS para `reveal`)
- **Lucide React** — iconografía consistente

## Diseño

Estética minimalista estilo Apple Newsroom / Apple Investor Relations:

- Tipografía **SF Pro Display / Text** con fallback a Inter
- Headlines display 96px → 40px clamp
- Fondo blanco neutro (`#ffffff`), superficies suaves (`#fbfbfd`)
- Acentos sistema iOS: azul `#0071e3`, rojo `#ff3b30`, naranja `#ff9500`, verde `#34c759`, amarillo `#ffcc00`
- Cards con border-radius 22px (Apple Music / News convention)
- Glass nav con `backdrop-filter: saturate(180%) blur(20px)`
- Animaciones `cubic-bezier(0.22, 1, 0.36, 1)` para easing tipo iOS

## Estructura

```
app/
  layout.tsx        # raíz HTML
  page.tsx          # composición de secciones
  globals.css       # tokens de diseño, helpers Apple-style

components/
  Nav.tsx           # nav glass sticky con detección scroll
  Hero.tsx          # tarjeta-headline gigante + KPIs meta
  EventoSection.tsx # cifras del accidente + descripción
  TimelineSection.tsx     # cronología forense vertical alternada
  ProvisionSection.tsx    # Recharts bar chart con marker de accidente
  CapexSection.tsx        # Recharts line chart material rodante vs comm
  AnomaliasSection.tsx    # 4 anomalías + EFE Central (utilidad → pérdida)
  EscenariosSection.tsx   # tabs interactivas optimista/base/pesimista + PieChart
  MatrizSection.tsx       # matriz Probabilidad × Impacto 5x5 interactiva
  RedFlagsSection.tsx     # 10 red flags + tabla cumplimiento NIIF/NICSP
  RecuperacionSection.tsx # 2025 dato público + lectura crítica
  RecomendacionesSection.tsx # 6 recomendaciones + 10 preguntas CMF + footer
  Reveal.tsx              # IntersectionObserver hook para fade-in scroll

data/
  forensic.ts       # dataset central tipado con todas las cifras

public/
  Informe_Forense_EFE_San_Bernardo.docx
  Informe_Forense_EFE_San_Bernardo.pptx
```

## Desarrollo local

```bash
npm install
npm run dev
# abre http://localhost:3000
```

## Deploy a Vercel desde GitHub

1. Crea un repositorio en GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial: informe forense EFE × San Bernardo"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/efe-san-bernardo.git
   git push -u origin main
   ```

2. Importa el repo en [vercel.com/new](https://vercel.com/new). Detecta Next.js automáticamente. Sin variables de entorno requeridas.

3. Deploy. Listo.

## Fuentes utilizadas

- 17 estados financieros consolidados de EFE (mar-2022 a dic-2025) — auditados por EY (2022-2024) y Deloitte (2025)
- Sitio público Transparencia Activa EFE: [efe.cl/corporativo/transparencia-activa](https://www.efe.cl/corporativo/transparencia-activa/efe-trenes-de-chile/informacion-financiera/)
- Comunicado oficial EFE del 29-oct-2024 (José Solorza, Gerente General)
- Informe UIAF + Deutsche Bahn entregado a Fiscalía el 29-oct-2024
- Oficio CMF 4887 del 16-feb-2011 — autorización a EFE para aplicar NICSP 21
- Cobertura de medios: La Tercera, T13, CNN Chile, El Amanecer de Lo Herrera, Portal Portuario
- Wikipedia: *Accidente ferroviario de San Bernardo de 2024*

## Disclaimer

Este informe utiliza información pública y los estados financieros revisados. Las inferencias e hipótesis se etiquetan como tales. Documento de análisis técnico independiente sin pretensión de constituir asesoría legal ni recomendación de inversión.

Mayo 2026.
