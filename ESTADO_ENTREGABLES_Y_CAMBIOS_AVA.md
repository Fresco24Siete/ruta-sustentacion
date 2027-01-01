# Estado Consolidado de Entregables, Faltantes y Cambios Realizados — Proyecto AVA (`pg1435`)

**Proyecto oficial EISI:** *Diseño, implementación y evaluación de un Ambiente Virtual de Aprendizaje (AVA) en Moodle-UIS con notebooks interactivos, autocalificación e inteligencia artificial para el curso de Algoritmos y Programación del programa de Ingeniería en Inteligencia Artificial*  
**Asignatura:** `41333 — Algoritmos y Programación` (2.º semestre, Ingeniería en Inteligencia Artificial — EISI-UIS)  
**Modalidad:** Práctica en la Docencia  
**Autores:** Diego Alejandro López Camacho (`2200162`) y Bryan Andrey Silva Vergel (`2221102`)  
**Director:** Jheyston Omar Serrano Luna, MSc  
**Plan de Trabajo base:** [EISI_2026-05-30_14-31-33_pg1435.pdf](file:///home/bryan/ruta-sustentacion-ava/EISI_2026-05-30_14-31-33_pg1435.pdf) *(radicado `pg1435`, 25 de mayo de 2026)*  
**Fecha de corte de auditoría:** 28 de diciembre de 2026  
**Suite de diseño de ingeniería (nueva):** [AVA/docs/diseno_ingenieria/](file:///home/bryan/AVA/docs/diseno_ingenieria/README.md) — Informe F1, SRS, Historias de Usuario, Matriz de Trazabilidad, C4/UML, Selección A3.2, Manual y Catálogo.

**Fuentes locales cruzadas en este documento:**
1. **Repositorio de preparación y ruta:** [ruta-sustentacion-ava](file:///home/bryan/ruta-sustentacion-ava) ([RUTA_SUSTENTACION_AVA.md](file:///home/bryan/ruta-sustentacion-ava/RUTA_SUSTENTACION_AVA.md)).
2. **Repositorio de producción del sistema:** [AVA](file:///home/bryan/AVA) (`HEAD b5821e2`), indexado con **Graphify (`v0.9.137`)** en [graphify-out/](file:///home/bryan/AVA/graphify-out) (**2.449 nodos, 5.262 aristas y 143 comunidades** en [GRAPH_REPORT.md](file:///home/bryan/AVA/graphify-out/GRAPH_REPORT.md)).
3. **Carpeta de instrumentos y datos empíricos de Fase 4:** [test/](file:///home/bryan/test) (consentimiento informado, PDFs completos de los 3 instrumentos y hojas `.xlsx` con las respuestas reales de los grupos Experimental y Control).

---

## Panorama Visual del Estado Actual por Fase

```mermaid
flowchart LR
    subgraph F1["Fase 1 — Análisis Moodle-UIS (OE1)"]
        F1A["Informe F1 + Matriz Moodle×Microcomp. + Brechas B1–B6 redactados (~90%)"]
        F1B["Falta: Acta DSI + V.°B.° director"]
    end

    subgraph F2["Fase 2 — Requerimientos SRS (OE2)"]
        F2A["SRS (RF/RNF/RC + Ley 1581), 18 HU y Matriz de trazabilidad redactados (~95%)"]
        F2B["Falta: V.°B.° del director"]
    end

    subgraph F3["Fase 3 — Construcción AVA (OE3)"]
        F3A["AVA en producción + 12/16 cuadernillos + Reportes pruebas A3.5 (~90%)"]
        F3B["C4/UML, A3.2, Manual y Catálogo redactados. Falta: Sem. 13–16"]
    end

    subgraph F4["Fase 4 — Evaluación Cohorte 2026-2 (OE4)"]
        F4A["LISTO en test/: Pre (n=29), Post (13 AVA + 8 Ctrl), Percepción y Consentimiento"]
        F4B["Falta: Actas Jueces + Dump SQL Hetzner + Notas VD1 + Scripts estadísticos + Libro"]
    end

    F1 --> F2 --> F3 --> F4
```

---

## 1. Matriz Ejecutiva: Los 17 Entregables del Plan Oficial EISI (`pg1435`)

Según la **Tabla 2 (pp. 19–20)**, las **Secciones 5.3–5.6 (pp. 20–21)** y el **Anexo B (pp. 31–35)** del Plan de Trabajo, estos son los **17 documentos/entregables** comprometidos y su estado real verificado hoy:

| # | Fase / OE | Entregable exigido en el Plan (`pg1435`) | Estado | Qué ya existe hoy (archivos reales) | Qué falta exactamente |
|---:|---|---|---|---|---|
| **1** | **F1 (`OE1`)** | **Informe F1:** Caracterización funcional de Moodle-UIS y **Lista priorizada de brechas** (`A1.1`, `A1.2`, `A1.4`) | **Redactado (~95 %)** | **Nuevo:** [01_INFORME_F1_ANALISIS_MOODLE_UIS.md](file:///home/bryan/AVA/docs/diseno_ingenieria/01_INFORME_F1_ANALISIS_MOODLE_UIS.md) (A1.1–A1.4, brechas `B1`–`B6`). Insumos: Caracterización LTI 1.1, Basic Outcomes y restricciones `iframe`/cookies en [ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md), [flujo_actual_ava.md](file:///home/bryan/AVA/docs/flujo_actual_ava.md) y [PENDIENTES_AVA.md](file:///home/bryan/AVA/PENDIENTES_AVA.md). | Revisión y V.°B.° del director. |
| **2** | **F1 (`OE1`)** | **Matriz `Capacidades Moodle-UIS × Microcompetencias`** (`mCC87`, `mCP17`, `mCC103`, `mCP88`) (`A1.3`) | **Redactado (~95 %)** | **Nuevo:** matriz incluida en [01_INFORME_F1_ANALISIS_MOODLE_UIS.md](file:///home/bryan/AVA/docs/diseno_ingenieria/01_INFORME_F1_ANALISIS_MOODLE_UIS.md) con el descarte de `mCP88`. Insumos: Catálogo PEP `I1..I7` y justificación del cambio a **3 microcompetencias evaluables con notebooks** (`mCC87`, `mCP17`, `mCC103`) en [modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md) y [competencias.json](file:///home/bryan/AVA/notebook/cuadernillos/competencias.json). | Revisión del director. |
| **3** | **F1 (`OE1`)** | **Acta de validación con DSI + V.°B.° del director** (`Hito F1`, Tabla 2 F1, `§5.3`) | **Falta (0 %)** | No existe en este computador soporte firmado o correo con funcionario de la DSI. | Aportar constancia/acta/correo de validación con DSI (respaldo institucional de LTI 1.1) y aprobación del director. |
| **4** | **F2 (`OE2`)** | **Documento SRS del AVA aprobado por el director** (`RF`, `RNF` incl. Ley 1581/2012, `Complementarios` y criterios de aceptación) (`A2.1`–`A2.4`) | **Redactado (~95 %)** | **Nuevo:** [02_SRS_REQUERIMIENTOS_AVA.md](file:///home/bryan/AVA/docs/diseno_ingenieria/02_SRS_REQUERIMIENTOS_AVA.md) (`RF-01`..`RF-14`, `RNF-01`..`RNF-10`, `RC-01`..`RC-07`, Ley 1581/2012) + [03_HISTORIAS_DE_USUARIO_AVA.md](file:///home/bryan/AVA/docs/diseno_ingenieria/03_HISTORIAS_DE_USUARIO_AVA.md) (`HU-01`..`HU-18`, Gherkin). Insumos: Contratos REST, seguridad, límites de memoria, reglas ABP y analítica en [API.md](file:///home/bryan/AVA/docs/API.md), [ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md), [TELEMETRIA.md](file:///home/bryan/AVA/docs/TELEMETRIA.md), [NBEXCHANGE.md](file:///home/bryan/AVA/NBEXCHANGE.md), [TUTOR_IA.md](file:///home/bryan/AVA/TUTOR_IA.md) y [modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md). | V.°B.° del director. |
| **5** | **F2 (`OE2`)** | **Matriz de trazabilidad `Requerimientos ↔ Microcompetencias`** (`A2.4`, Tabla 2 F2) | **Redactado (~95 %)** | **Nuevo:** [04_MATRIZ_TRAZABILIDAD_AVA.md](file:///home/bryan/AVA/docs/diseno_ingenieria/04_MATRIZ_TRAZABILIDAD_AVA.md) (`OE ↔ Brecha ↔ RF/RNF/RC ↔ HU ↔ microcompetencia ↔ código ↔ prueba`). Existe trazabilidad `Ejercicio ↔ Microcompetencia` en [competencias.json](file:///home/bryan/AVA/notebook/cuadernillos/competencias.json) sobre las **3 microcompetencias en alcance**. | Revisión del director. |
| **6** | **F3 (`OE3`)** | **Diseño Arquitectónico Modelo C4 (Contexto y Contenedores) + Selección y Justificación Tecnológica** (`A3.1`, `A3.2`) | **Redactado (~95 %)** | **Nuevo:** [05_DISENO_ARQUITECTONICO_Y_DIAGRAMAS_C4.md](file:///home/bryan/AVA/docs/diseno_ingenieria/05_DISENO_ARQUITECTONICO_Y_DIAGRAMAS_C4.md) (C4 N1–N3 con LTI 1.1, 4 secuencias, ER, estados N1/N2/N3, despliegue) + [06_SELECCION_Y_JUSTIFICACION_TECNOLOGICA_A3_2.md](file:///home/bryan/AVA/docs/diseno_ingenieria/06_SELECCION_Y_JUSTIFICACION_TECNOLOGICA_A3_2.md) (5 ejes, contraste CodeRunner). Insumos: Topología y diagramas Mermaid en [ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md) y [TELEMETRIA.md](file:///home/bryan/AVA/docs/TELEMETRIA.md); justificaciones en [NBEXCHANGE.md](file:///home/bryan/AVA/NBEXCHANGE.md), [ORIGEN.md](file:///home/bryan/AVA/notebook/nbexchange_cliente/ORIGEN.md), [TUTOR_IA.md](file:///home/bryan/AVA/TUTOR_IA.md) y [RUTA_SUSTENTACION_AVA.md](file:///home/bryan/ruta-sustentacion-ava/RUTA_SUSTENTACION_AVA.md). | Revisión del director; exportar diagramas a imagen para el libro. |
| **7** | **F3 (`OE3`)** | **Repositorio del AVA funcional** (`A3.3`, Tabla 2 F3 y F4) | **LISTO (~95 %)** | Stack completo en producción en [AVA](file:///home/bryan/AVA) ([docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml), Hub, `nbexchange`, Go, PostgreSQL `v2`–`v7`, Tutor Gemini y paneles Tornado). | *Mejora futura ya acotada:* persistencia SQL de turnos del Tutor IA ([PENDIENTE_TUTOR_IA.md](file:///home/bryan/AVA/PENDIENTE_TUTOR_IA.md)). |
| **8** | **F3 (`OE3`)** | **Manual de despliegue** (`Tabla 2 F3`) | **LISTO (~95 %)** | **Nuevo:** [07_MANUAL_DESPLIEGUE_Y_OPERACION_AVA.md](file:///home/bryan/AVA/docs/diseno_ingenieria/07_MANUAL_DESPLIEGUE_Y_OPERACION_AVA.md) unificado (modo dominio + túnel, LTI 1.1, respaldos). Insumos: [README.md](file:///home/bryan/AVA/README.md), [GUIA_PROFESOR.md](file:///home/bryan/AVA/servidor/GUIA_PROFESOR.md), [instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh), [instalar-servidor.sh](file:///home/bryan/AVA/servidor/instalar-servidor.sh), [diagnostico.sh](file:///home/bryan/AVA/servidor/diagnostico.sh) y [formgrader_ayuda.js](file:///home/bryan/AVA/notebook/formgrader_ayuda.js). | Corregir la rama en `GUIA_PROFESOR.md:28`. |
| **9** | **F3 (`OE3`)** | **Conjunto de contenidos didácticos y cuadernos autocalificados** (`A3.4`, Tabla 2 F3 y F4) | **LISTO al 75 % (12/16 sem.)** | **Nuevo:** [08_CATALOGO_CURRICULAR_CUADERNILLOS.md](file:///home/bryan/AVA/docs/diseno_ingenieria/08_CATALOGO_CURRICULAR_CUADERNILLOS.md) (ficha y mapeo verificado contra notebooks). Insumos: `semana_01` a `semana_12` verificadas en [notebook/cuadernillos/](file:///home/bryan/AVA/notebook/cuadernillos) y [notebook/notebook_semana/](file:///home/bryan/AVA/notebook/notebook_semana) (44 ejs. calificables vivos, 370 pts, 13 quices, 132 pistas, `ava_motor.py`, `pseudo_uis.py`). | Construir `semana_13`–`16` (o formalizar cierre en 12 semanas) y actualizar 4 `.md` de `docs/` donde `mCC103`/`I4` aún aparece en `0`. |
| **10** | **F3 (`OE3`)** | **Reporte de pruebas de integración y aceptación** (`A3.5`, Tabla 2 F3) | **LISTO (~98 %)** | **Nuevo:** tabla puente `RF/RNF/RC ↔ suite ↔ resultado` en [04_MATRIZ_TRAZABILIDAD_AVA.md](file:///home/bryan/AVA/docs/diseno_ingenieria/04_MATRIZ_TRAZABILIDAD_AVA.md). Insumos: [ENSAYO_REAL_2026-08-23.md](file:///home/bryan/AVA/ENSAYO_REAL_2026-08-23.md), [INFORME_TELEMETRIA.md](file:///home/bryan/AVA/INFORME_TELEMETRIA.md) (`79/79`), [validacion_fase7.md](file:///home/bryan/AVA/docs/validacion_fase7.md) (`71/71`, `15/15`, `13/13`) y [nbexchange/pruebas/README.md](file:///home/bryan/AVA/nbexchange/pruebas/README.md). | — |
| **11** | **F4 (`OE4`)** | **Consentimiento Informado (Ley 1581/2012) y autorizaciones** (`Anexo B.2`, `B.4`) | **LISTO (~95 %)** | Texto completo en [Consentimiento Informado.txt](file:///home/bryan/test/Consentimiento%20Informado.txt), integrado en los 3 PDFs de [test/](file:///home/bryan/test) y aceptado por **`21/21` (100 %)** en Post-Test y Percepción. | Documentar en el libro que la mitigación anti-contaminación (`Anexo B.4`) se ejecutó técnicamente vía restricción de matrícula LTI en Moodle-UIS. |
| **12** | **F4 (`OE4`)** | **Guía de operación común docente (experimental vs. control)** (`Anexo B.4`) | **Borrador listo (falta V.°B.°)** | Formato sobrio B/N compilado en [GUIA_OPERACION_COMUN_DOCENTE_AVA.pdf](file:///home/bryan/ruta-sustentacion-ava/entregables_por_fase/fase_4_evaluacion/GUIA_OPERACION_COMUN_DOCENTE_AVA.pdf) ([.tex](file:///home/bryan/ruta-sustentacion-ava/entregables_por_fase/fase_4_evaluacion/GUIA_OPERACION_COMUN_DOCENTE_AVA.tex)) homologando microcurrículo, evaluaciones y aplicación Pre/Post entre secciones. | Revisión y firma/V.°B.° del director/docente del curso `41333`. |
| **13** | **F4 (`OE4`)** | **Instrumentos Pre-test y Post-test completos + Respuestas + Escala `0–3`** (`A4.2`, `Anexo B.3`, `B.5`) | **LISTOS instrumentos y datos (~90 %)** | PDFs completos y respuestas reales en [test/](file:///home/bryan/test): **Pre-test (`n=29`, 36 pts)** y **Post-test (`n=21`: 13 AVA + 8 Control, 32 pts)** con `20/21` pareados directos. | Construir tabla formal de mapeo `Ítems Pre (36) / Post (25) ↔ Microcompetencias (mCC87, mCP17, mCC103)` y regla de normalización a `[0, 1]` / `[0, 3]` + confirmar correo pre-test de `2264053`. |
| **14** | **F4 (`OE4`)** | **Validación por Jueces Expertos (formato y constancias firmadas)** (`Tabla 2 A4.2`, `Anexo B.5`) | **Formato listo (faltan firmas)** | Formato institucional sobrio B/N compilado en [FORMATO_VALIDACION_JUECES_EXPERTOS_AVA.pdf](file:///home/bryan/ruta-sustentacion-ava/entregables_por_fase/fase_4_evaluacion/FORMATO_VALIDACION_JUECES_EXPERTOS_AVA.pdf) ([.tex](file:///home/bryan/ruta-sustentacion-ava/entregables_por_fase/fase_4_evaluacion/FORMATO_VALIDACION_JUECES_EXPERTOS_AVA.tex)) para Pre-test, Post-test, Percepción y normalización `0–3`. | Enviar el formato + los 3 PDFs de instrumentos a 2 docentes jueces recomendados por el director y recolectar las actas firmadas. |
| **15** | **F4 (`OE4`)** | **Instrumento y respuestas de Percepción Estudiantil de cierre** (Likert + efecto novedad + abiertas) (`A4.2`, `Anexo B.1`, `B.4`, `B.5`) | **LISTO (~95 %)** | [Cuestionario de Satisfacción y Percepción (.pdf)](file:///home/bryan/test/Cuestionario%20de%20Satisfacci%C3%B3n%20y%20Percepci%C3%B3n%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28UIS%29.pdf) y [(.xlsx)](file:///home/bryan/test/Cuestionario%20de%20Satisfacci%C3%B3n%20y%20Percepci%C3%B3n%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28UIS%29%20%28Respuestas%29.xlsx) (`13 AVA + 8 Control`, incluye `mCP88` e **ítem 13 de efecto novedad**) + ratings in-app `cuadernillo_ratings`. | Ejecutar la **matriz de codificación temática** de las 3 preguntas abiertas (`4.1`–`4.3`) y reportar $n=2$ en sub-sección `3C` por salto del formulario. |
| **16** | **F4 (`OE4`)** | **Dataset anonimizado consolidado** (`Tabla 2 F4`, `A4.3`, `Anexo B.1`–`B.5`) | **Parcial (~55 %)** | Respuestas crudas completas en [test/](file:///home/bryan/test) + oficio y tabla consolidada DARA en Anexo A del Plan PDF. **Sin dump SQL local de Hetzner.** | Exportar PostgreSQL de producción (`curso 36074`), unir con notas definitivas (`VD1`) y cuestionarios pareados, y anonimizar eliminando correos y códigos reales. |
| **17** | **F4 (`OE4`)** | **Scripts de análisis estadístico + Informe Final (Libro de Grado)** (`A4.4`, `A4.5`, `Tabla 2 F4`, `Anexo B.5`) | **En cierre (~20 %)** | Calibración empírica de `CostoN3 = 2.0` en [modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md) e insumos técnicos completos. | Programar script estadístico reproducible (Mann–Whitney, Wilcoxon, $r$ de Rosenthal, $\delta$ de Cliff, Hake $g$, triangulación) y redactar el **Informe Final / Libro de Grado**. |

---

## 2. Detalle de Lo Que YA TENEMOS y Sus Referencias Exactas

### 2.1 Arquitectura, Seguridad, Backend, Tutor IA y Paneles en `/home/bryan/AVA`
*(Rutas y líneas verificadas mediante el grafo AST de Graphify en [graphify-out/graph.json](file:///home/bryan/AVA/graphify-out/graph.json))*

- **Orquestación y aislamiento de redes/imágenes:**
  - [docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml), [Caddyfile](file:///home/bryan/AVA/Caddyfile), [servidor/docker-compose.tunel.yml](file:///home/bryan/AVA/servidor/docker-compose.tunel.yml) y [servidor/Caddyfile.tunel](file:///home/bryan/AVA/servidor/Caddyfile.tunel) (red `moodle_jupyter_net` separada de `backend_db_net` con `internal: true`, cero puertos internos expuestos al host y cabecera `X-Forwarded-Proto: https` para validación OAuth en túnel).
  - Doble imagen Docker para ocultar `/opt/plantillas` con soluciones al estudiante: [notebook/Dockerfile](file:///home/bryan/AVA/notebook/Dockerfile) (alumno) vs. [notebook/Dockerfile.docente](file:///home/bryan/AVA/notebook/Dockerfile.docente) (docente).
- **Integración LTI 1.1 con Moodle-UIS y gestión de contenedores:**
  - `SpawnerAva` ([hub_config/jupyterhub_config.py:19](file:///home/bryan/AVA/hub_config/jupyterhub_config.py#L19)) y `LTIRoleAuthenticator` ([hub_config/jupyterhub_config.py:83](file:///home/bryan/AVA/hub_config/jupyterhub_config.py#L83)): autenticación OAuth 1.0a contra `lms.uis.edu.co`, recreación segura de contenedor ante cambio de rol, volúmenes persistentes `ava-trabajo-{username}`, `idle-culler` (`3600 s`), límites RAM (`768M` / `1536M`) y acuñación de token HMAC de sesión.
  - Intercambio HTTP `nbexchange` sin carpeta compartida: `UsuarioAva` ([nbexchange/nbexchange_config.py:45](file:///home/bryan/AVA/nbexchange/nbexchange_config.py#L45)) unificando el `user_id` numérico de Moodle, y cliente vendorizado con corrección de recolección tardía en [notebook/nbexchange_cliente/](file:///home/bryan/AVA/notebook/nbexchange_cliente) ([NBEXCHANGE.md](file:///home/bryan/AVA/NBEXCHANGE.md)).
- **Backend en Go 1.25 (`Gin` + `sqlx`), Seguridad HMAC y Motor Analítico N1/N2/N3:**
  - Enrutador principal `ConfigureRouter()` ([backend/internal/server/router/route.go:17](file:///home/bryan/AVA/backend/internal/server/router/route.go#L17)).
  - Tokens firmados en tiempo constante `Mint` / `MintConRol` / `Verify` ([backend/internal/auth/metricstoken.go:43-93](file:///home/bryan/AVA/backend/internal/auth/metricstoken.go#L43-L93)) e imposición de identidad `IdentidadVerificada` ([backend/internal/middleware/metricsauth.go:65](file:///home/bryan/AVA/backend/internal/middleware/metricsauth.go#L65)) que impide suplantación entre estudiantes o cursos.
  - Clasificador diagnóstico `NivelCompetencia()` ([backend/internal/service/nivelCompetencia.go:58](file:///home/bryan/AVA/backend/internal/service/nivelCompetencia.go#L58)) y endpoints docentes `PanelHandler` / `FichaHandler` / `CorteHandler` ([backend/internal/handler/panelDocenteHandler.go:43-267](file:///home/bryan/AVA/backend/internal/handler/panelDocenteHandler.go#L43-L267)).
  - Esquema PostgreSQL 16 evolutivo: [database/schema_v2.sql](file:///home/bryan/AVA/database/schema_v2.sql) y [migracion_v2.sql](file:///home/bryan/AVA/database/migracion_v2.sql) a [migracion_v7.sql](file:///home/bryan/AVA/database/migracion_v7.sql) (`exercise_attempts`, `attempt_errors`, `cuadernillo_ratings`, `cuadernillo_notas`, `competencias`, `ejercicio_competencias` con trigger deferrable de máximo 2 competencias por ejercicio, y `corte_competencia` JSONB).
- **Tutor IA Socrático con Google Gemini:**
  - Frontend con filtro anti-fuga de `assert`/`test_`: [notebook/tutor_ia.js](file:///home/bryan/AVA/notebook/tutor_ia.js).
  - Puente Tornado con cuota de 5 consultas por cuadernillo: [notebook/tutor_bridge.py](file:///home/bryan/AVA/notebook/tutor_bridge.py).
  - Handler y cliente concurrente con semáforo y failover `gemini-3.5-flash` → `gemini-3.5-flash-lite`: `ChatHandler` ([backend/internal/handler/tutorHub.go:13](file:///home/bryan/AVA/backend/internal/handler/tutorHub.go#L13)), `ConnecGeminiApi` ([backend/pkg/tutor/connectionGeminiApi.go:74](file:///home/bryan/AVA/backend/pkg/tutor/connectionGeminiApi.go#L74)) y bucle socrático de 5 pasos `BuildTutorPrompt` ([backend/pkg/tutor/prompt.go:91](file:///home/bryan/AVA/backend/pkg/tutor/prompt.go#L91)).
- **Telemetría Frontend, Paneles Nativos y Despliegue Automatizado:**
  - Captura de ejecuciones, buffer `localStorage` y abandonos `sin_validar` por `sendBeacon`: [notebook/custom.js](file:///home/bryan/AVA/notebook/custom.js) + [notebook/metrics_bridge.py](file:///home/bryan/AVA/notebook/metrics_bridge.py).
  - Panel del estudiante `/panel` y micro-encuesta `/panel/valorar/<codigo>` (`ValorarHandler` en [notebook/panel_bridge.py:845](file:///home/bryan/AVA/notebook/panel_bridge.py#L845)); panel docente `/panel-docente` cruzando 4 fuentes en vivo ([notebook/panel_docente_bridge.py](file:///home/bryan/AVA/notebook/panel_docente_bridge.py)) y subida automática de notas tras *Autograde* ([notebook/admin_bridge.py](file:///home/bryan/AVA/notebook/admin_bridge.py)).
  - Instaladores idempotentes y guía operativa: [servidor/instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh), [servidor/instalar-servidor.sh](file:///home/bryan/AVA/servidor/instalar-servidor.sh), [servidor/diagnostico.sh](file:///home/bryan/AVA/servidor/diagnostico.sh), [servidor/indicador/ava_indicador.py](file:///home/bryan/AVA/servidor/indicador/ava_indicador.py) y [servidor/GUIA_PROFESOR.md](file:///home/bryan/AVA/servidor/GUIA_PROFESOR.md).

### 2.2 Contenidos Didácticos, Motores Pedagógicos y Pruebas (`A3.4` y `A3.5`)
- **12 cuadernillos semanales completos y validados (`semana_01` a `semana_12`):**
  - Fuentes declarativas en [notebook/cuadernillos/semana_01/](file:///home/bryan/AVA/notebook/cuadernillos/semana_01) … [semana_12/](file:///home/bryan/AVA/notebook/cuadernillos/semana_12) y `.ipynb` compilados en [notebook/notebook_semana/](file:///home/bryan/AVA/notebook/notebook_semana): **44 ejercicios calificables vivos** (`370 puntos`), **13 quices formativos**, **132 pistas escalonadas** (3 por ejercicio) y dosificación calibrada a ~34–39 min en `semana_03`–`12` con [estimar_tiempo.py](file:///home/bryan/AVA/notebook/cuadernillos/estimar_tiempo.py).
  - Motores incrustados en archivo único ([constructor.py](file:///home/bryan/AVA/notebook/cuadernillos/constructor.py)):
    - [ava_motor.py](file:///home/bryan/AVA/notebook/cuadernillos/motor/ava_motor.py): gamificación formativa sin impacto en nota, validación instantánea sin filtrar respuestas `revisar()` con hashes `SHA-256` ([ava_motor.py:460](file:///home/bryan/AVA/notebook/cuadernillos/motor/ava_motor.py#L460)) e inspección estática `AST` `sin_usar()` ([ava_motor.py:502](file:///home/bryan/AVA/notebook/cuadernillos/motor/ava_motor.py#L502)).
    - [pseudo_uis.py](file:///home/bryan/AVA/notebook/cuadernillos/motor/pseudo_uis.py) (4.041 líneas): intérprete de pseudocódigo estilo UIS sin tracebacks de Python, catálogo de **14 errores pedagógicos (`PS01`–`PS14`)**, tabla de traza, diagramas SVG y traducción 1:1 a Python.
  - Mapeo vigente en [competencias.json](file:///home/bryan/AVA/notebook/cuadernillos/competencias.json): **`mCC87` (`I3`)** = 36 ejs. vivos (47 en JSON con históricos), **`mCP17` (`I1`)** = 16 ejs. vivos (18 en JSON), **`mCC103` (`I4`)** = 4 ejs. vivos en `semana_11` y `semana_12`, **`mCP88` (`I7`)** = 0 (`en_alcance = FALSE`).
- **Evidencia documental de pruebas (`A3.5`):**
  - [ENSAYO_REAL_2026-08-23.md](file:///home/bryan/AVA/ENSAYO_REAL_2026-08-23.md) (ensayo real en `lms.uis.edu.co`, curso `28053`, 9/11 hallazgos corregidos el mismo día).
  - [INFORME_TELEMETRIA.md](file:///home/bryan/AVA/INFORME_TELEMETRIA.md) (`79/79` casos aprobados).
  - [docs/validacion_fase7.md](file:///home/bryan/AVA/docs/validacion_fase7.md) (`71/71` tests backend Python, `15/15` JS, `13/13` Fase 7, `37/37` ejecución en kernel limpio con [verificar.py](file:///home/bryan/AVA/notebook/cuadernillos/verificar.py) y tests unitarios Go).

### 2.3 Instrumentos, Consentimiento y Datos Reales de Fase 4 (`OE4`) en `/home/bryan/test`
1. **Consentimiento Informado (Ley 1581/2012):**
   - [Consentimiento Informado.txt](file:///home/bryan/test/Consentimiento%20Informado.txt) + texto legal integrado al inicio de los 3 formularios PDF (invocando Art. 15 C.P., **Ley Estatutaria 1581 de 2012** y Decreto 1377 de 2013, cubriendo cuestionarios y métricas de uso en plataforma), con **`21/21` (100 %) de autorizaciones expresas** en el cierre.
2. **Pre-Test (Evaluación Diagnóstica — aplicada el `19/08/2026`):**
   - Formulario completo con imágenes y código: [Evaluación Diagnóstica - Algoritmia y Programación.pdf](file:///home/bryan/test/Evaluaci%C3%B3n%20Diagn%C3%B3stica%20-%20Algoritmia%20y%20Programaci%C3%B3n.pdf) (24 págs., 36 preguntas de `1 pt` con opción *"No sé / no respondo"*).
   - Respuestas crudas: [Evaluación Diagnóstica - Algoritmia y Programación (Respuestas).xlsx](file:///home/bryan/test/Evaluaci%C3%B3n%20Diagn%C3%B3stica%20-%20Algoritmia%20y%20Programaci%C3%B3n%20%28Respuestas%29.xlsx) (**29 estudiantes** al inicio del semestre).
3. **Post-Test (aplicado el `23/11/2026` a ambos grupos en condiciones comparables):**
   - Formulario completo con todos los bloques de código: [Post-Test — Algoritmos y Programación (Ingeniería en IA - UIS).pdf](file:///home/bryan/test/Post-Test%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28Ingenier%C3%ADa%20en%20IA%20-%20UIS%29.pdf) (24 págs., `P1`–`P25` sobre `32 pts`: `18` ítems de `1 pt` y `7` ítems de `2 pts` — `P10`, `P11`/`P12`, `P14`, `P15`, `P17`, `P24`, `P25`, clave verificada al 100 % en los 21 alumnos).
   - Respuestas crudas: [Post-Test — Algoritmos y Programación (Ingeniería en IA - UIS) (Respuestas).xlsx](file:///home/bryan/test/Post-Test%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28Ingenier%C3%ADa%20en%20IA%20-%20UIS%29%20%28Respuestas%29.xlsx) (**21 estudiantes**: **13 Grupo Experimental AVA** y **8 Grupo Control Tradicional**).
   - **Pareamiento y resultados preliminares verificados:** `20/21` emparejan directamente con el Pre-test (`12` AVA + `8` Control; solo resta asociar el correo Gmail inicial del código `2264053`). Ambos grupos iniciaron con **equivalencia basal prácticamente idéntica (`47.7 %` AVA vs. `47.2 %` Control)** y alcanzaron ganancias importantes (**AVA sube a `73.7 %`, Ganancia Normalizada de Hake media $g = 0.497$**; Control sube a `78.9 %`, $g = 0.607$), comportamiento consistente con la literatura de ABP citada en el propio Plan (`Serevičienė et al., 2024 [13]`).
4. **Cuestionario de Satisfacción y Percepción de cierre (`23/11/2026`):**
   - Formulario completo: [Cuestionario de Satisfacción y Percepción — Algoritmos y Programación (UIS).pdf](file:///home/bryan/test/Cuestionario%20de%20Satisfacci%C3%B3n%20y%20Percepci%C3%B3n%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28UIS%29.pdf) (15 págs.).
   - Respuestas crudas: [Cuestionario de Satisfacción y Percepción — Algoritmos y Programación (UIS) (Respuestas).xlsx](file:///home/bryan/test/Cuestionario%20de%20Satisfacci%C3%B3n%20y%20Percepci%C3%B3n%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28UIS%29%20%28Respuestas%29.xlsx) (**21 estudiantes**: **13 Experimental + 8 Control**). Cubre Likert común `1`–`14`, autopercepción explícita de **`mCC87`, `mCP17`, `mCC103` y `mCP88` (ítems 8–11)**, **ítem 13 explícito de mitigación del Efecto Novedad (`Anexo B.4`)**, evaluación técnica del AVA (**`11/13 = 84.6 %` usaron el Tutor IA Socrático**) y **3 preguntas abiertas (`4.1`–`4.3`)**.

---

## 3. Lo Que HACE FALTA (Lista Accionable Separada por Origen)

### 3.1 Grupo A — Insumos externos que deben traerse/confirmarse fuera de este computador
- [ ] **1. Acta o constancia de validación con interlocutor de la DSI-UIS + V.°B.° del director** (`Hito F1` y `Hito F2`): correo oficial, acta de reunión o constancia firmada que respalde institucionalmente las políticas de `lms.uis.edu.co` y la adopción de LTI 1.1.
- [ ] **2. Formato y constancias/actas firmadas de validación por Jueces Expertos** (`Actividad A4.2` y `Anexo B.5`): soporte documental de la revisión experta de los instrumentos Pre-test, Post-test y Percepción.
- [ ] **3. Dump o exportación SQL/CSV de PostgreSQL del servidor de producción (`curso 36074` en Hetzner):** necesario para cruzar por código estudiantil los **13 estudiantes del grupo AVA** con sus trazas reales (`exercise_attempts`, `attempt_errors`, `cuadernillo_ratings`, `cuadernillo_notas`, `corte_competencia`) y calcular el componente del **`35 %` de trazas** del `Anexo B.5`. *(Hoy en local solo están las cifras agregadas de 18 alumnos y 696 intentos citadas en [flujo_actual_ava.md](file:///home/bryan/AVA/docs/flujo_actual_ava.md)).*
- [ ] **4. Notas definitivas del curso `41333` (`VD1`, escala 0.0–5.0) + cruce del código `2264053`:** listado de calificaciones definitivas de cierre de semestre de las secciones Experimental y Control (primera Variable Dependiente del `Anexo B.1`), e identificar cuál de los correos Gmail no cruzados del Pre-test corresponde al estudiante `2264053` (`juan2264053@correo.uis.edu.co`) para cerrar el pareamiento en **21/21**.

### 3.2 Grupo B — Documentos, tablas y scripts que YA PODEMOS CONSTRUIR con lo disponible en este PC
- [x] **5. Documentos formales Fase 1 (`OE1`):** redactar el **Informe F1 unificado**, la **Matriz `Capacidades nativas Moodle-UIS × Microcompetencias`** (dejando documentado el ajuste de 4 a las **3 microcompetencias evaluables con notebooks**: `mCC87`, `mCP17`, `mCC103`) y la **Lista codificada y priorizada de brechas**.
- [x] **6. Documentos formales Fase 2 (`OE2`):** redactar el **Documento SRS formal** (`RF-xx`, `RNF-xx` incluyendo el apartado normativo de **Ley 1581/2012** sobre datos en PostgreSQL y prompts a Gemini, y `RC-xx` con criterios de aceptación verificables) + la **Matriz de Trazabilidad `Requerimientos ↔ Microcompetencias`** *(y archivar/actualizar [CONTRATO_JSON_BACKEND.md](file:///home/bryan/AVA/CONTRATO_JSON_BACKEND.md) v1 obsoleto)*.
- [ ] **7. Documentos formales Fase 3 (`OE3`):** *(C4, A3.2, Manual y Tabla puente ya redactados en `AVA/docs/diseno_ingenieria/`; quedan los ítems sin marcar)*
  - ✅ Elaborar los **2 diagramas formales Modelo C4** (Nivel 1 Contexto con actores y Google Gemini API; Nivel 2 Contenedores corrigiendo explícitamente LTI 1.3 → **LTI 1.1**).
  - ✅ Redactar el documento/sección de **Selección y Justificación Tecnológica (`A3.2`)** comparando alternativas en los 5 ejes del Plan (incluyendo el contraste explícito con **CodeRunner `[16]`**, **Go 1.25** y **PostgreSQL 16**).
  - ✅ Consolidar el **Manual de Despliegue y Operación** (uniendo modo público `AVA_DOMINIO` + modo túnel Tailscale, configuración LTI en «Ventana nueva» y privacidad en Moodle, backups de los 4 volúmenes, toma de cortes y corrección de la rama en `GUIA_PROFESOR.md:28`).
  - Elaborar la **Tabla puente `Requerimientos SRS ↔ Suites de prueba A3.5`** y actualizar los 4 archivos `.md` de septiembre en `AVA/docs/` que aún reportaban `0` ejercicios en `mCC103` (`I4`).
  - Definir sobre contenidos (`A3.4`): construir `semana_13`–`16` o dejar documentado y justificado el alcance en las **12 semanas nucleares**.
- [ ] **8. Procesamiento estadístico, Dataset Anonimizado y Libro Final de Fase 4 (`OE4`):**
  - Construir la **Tabla de mapeo `Ítem Pre (36) e Ítem Post (25) ↔ Microcompetencias (mCC87, mCP17, mCC103)`** y su regla de normalización a `[0, 1]` y `[0, 3]` (`Anexo B.5`), aplicando en script la recalificación limpia de los 3 ítems detectados en el Pre-test (`Q11`, `Q12`, `Q16`).
  - Programar el **script reproducible en Python de análisis estadístico (`A4.4`)**: pruebas no paramétricas **Mann–Whitney** (inter-grupo), **Wilcoxon** (intra-grupo pre–post), **ANCOVA por rangos** (si se requiere por sub-escala), tamaños de efecto **$r$ de Rosenthal** y **$\delta$ de Cliff**, **Ganancia Normalizada de Hake ($g$)**, comparación Likert `1`–`14` y triangulación por microcompetencia.
  - Elaborar la **Matriz de codificación temática** de las preguntas abiertas (`4.1`–`4.3` de Percepción + pregunta abierta del Post-test) y generar el **Dataset Anonimizado** publicable (con IDs seudonimizados `EST_01..EST_29`, sin correos ni códigos UIS).
  - Redactar la **Guía de operación común docente (`Anexo B.4`)** y consolidar el **Informe Final / Libro de Trabajo de Grado (`A4.5`)**.

---

## 4. Registro Completo de Cambios y Ajustes respecto al Plan Oficial EISI (`pg1435`)

Esta sección consolida **todos los cambios técnicos y metodológicos** ocurridos entre el Plan aprobado en mayo de 2026 (`pg1435`) y la ejecución real del proyecto, actualizados con la evidencia de [AVA](file:///home/bryan/AVA) y [test/](file:///home/bryan/test). *(Recuerda que la selección tecnológica concreta de los componentes está respaldada literalmente por la **Actividad `A3.2`** del Plan).*

### 4.1 Cambios de Ingeniería y Arquitectura (Fases 1 a 3)

1. **Integración con Moodle-UIS: de `LTI 1.3 Advantage (OIDC/JWKS)` a `LTI 1.1 (OAuth 1.0a)`**
   - *En `pg1435` (`§4.6`, `§4.8`, `A3.3`):* Integración vía LTI 1.3 Advantage.
   - *Qué se hizo ([hub_config/jupyterhub_config.py:83](file:///home/bryan/AVA/hub_config/jupyterhub_config.py#L83)):* Se integró con `lms.uis.edu.co` mediante `LTI11Authenticator` (`/hub/lti/launch` firmado con OAuth 1.0a HMAC-SHA1 sobre TLS).
   - *Por qué:* Como hallazgo directo de `OE1`, LTI 1.3 requiere registro global de claves RSA/JWKS y `client_id` OIDC en la administración central del LMS por la DSI, mientras que Moodle-UIS habilita nativamente **LTI 1.1 por curso**, permitiendo operar en producción real sin bloqueos administrativos (verificado en >124 lanzamientos reales) y reforzando la seguridad interna con tokens propios HMAC-SHA256 (`metricstoken.go`).

2. **Retorno de calificaciones: de `AGS directo al Gradebook de Moodle` a `Automatización de notas en Paneles AVA + Infraestructura Basic Outcomes lista en código/BD (sin activarse hacia Moodle porque solo participó la mitad del salón)`**
   - *En `pg1435` (`§1`, `§4.6`):* Devolución automática de notas al libro de Moodle mediante AGS.
   - *Qué se dejó implementado en código ([notebook/admin_bridge.py](file:///home/bryan/AVA/notebook/admin_bridge.py), [notebook/registrar_notas.py](file:///home/bryan/AVA/notebook/registrar_notas.py), [backend/internal/repository/estudiantesRepository.go](file:///home/bryan/AVA/backend/internal/repository/estudiantesRepository.go), [backend/internal/repository/notasRepository.go](file:///home/bryan/AVA/backend/internal/repository/notasRepository.go)):* Al usar LTI 1.1 el estándar aplicable es **Basic Outcomes (`replaceResult`)**. El código ya automatiza al 100 % el paso de notas desde `nbgrader` hacia PostgreSQL (`cuadernillo_notas`, protegiendo la columna `enviado_a_moodle_en`) y su publicación inmediata en `/panel` y `/panel-docente` al pulsar *Autograde*, y además captura y persiste `lis_result_sourcedid` y `lis_outcome_service_url` en la tabla `estudiantes`. Únicamente se dejó sin activar/conectar el `POST` final hacia el libro de notas de Moodle.
   - *Por qué no se implementó hacia el Moodle del curso:* **Porque en el salón solo participó aproximadamente la mitad de los estudiantes en el AVA (grupo experimental, mientras la otra mitad siguió la modalidad tradicional / grupo control)**. Empujar calificaciones automáticas al *gradebook* compartido del aula de Moodle habría modificado las casillas oficiales únicamente para la mitad intervenida del salón, descuadrando el libro de notas frente al resto del grupo (además de que se dispuso un solo enlace LTI de entrada al AVA para no saturar el aula compartida con 12 actividades LTI semanales). Cuando el AVA se institucionalice para el 100 % del salón, la persistencia en BD ya está lista para disparar `replaceResult` con un enlace LTI por cuadernillo.

3. **Infraestructura de despliegue: de `Servidor central DSI de 250 GB RAM` (`Tabla 5`) a `Stack portátil Docker Compose en Modo Dual (VPS Público o Servidor Local con Tailscale Funnel)`**
   - *En `pg1435`:* Despliegue sobre el servidor central de 250 GB RAM administrado por la DSI.
   - *Qué se hizo ([docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml), [servidor/instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh)):* Stack autónomo Docker Compose con dos modos automáticos: **modo público con dominio + Caddy TLS** (usado en el ensayo GCP y en producción real sobre Hetzner conectado a `lms.uis.edu.co`) y **modo túnel con Tailscale Funnel** operable en cualquier equipo Linux del docente/laboratorio detrás de NAT, migrable en minutos a una VM de la DSI con un solo comando.

4. **Cambio formal de 4 a `3 microcompetencias` (`mCC87`, `mCP17`, `mCC103`) porque `mCP88` no era evaluable con los notebooks**
   - *En `pg1435` (`Resumen`, `Anexo B.6`):* Se plantearon inicialmente 4 microcompetencias del PEP (`mCC87`, `mCP17`, `mCC103`, `mCP88`).
   - *Qué se hizo ([database/migracion_v7.sql](file:///home/bryan/AVA/database/migracion_v7.sql), [docs/modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md), [notebook/cuadernillos/competencias.json](file:///home/bryan/AVA/notebook/cuadernillos/competencias.json)):* Se realizó el **cambio explícito de alcance a solo 3 microcompetencias** (**`mCC87` / `I3`**, **`mCP17` / `I1`** y **`mCC103` / `I4`**, todas con `en_alcance = TRUE`), retirando **`mCP88` (`I7`, investigar y seleccionar fuentes confiables)** (`en_alcance = FALSE`, 0 ejercicios) porque **no era evaluable mediante los notebooks interactivos de programación** (ningún `assert` de Python puede verificar honestamente la confiabilidad de fuentes bibliográficas). *(Nota: `mCP88` solo se incluyó como pregunta referencial de autopercepción en el ítem 11 de la encuesta de satisfacción, pero el alcance evaluativo del AVA y de los tests es de 3 microcompetencias).*

5. **Motor analítico de trazas: de `promedio con tiempo por celda` a `Clasificación diagnóstica N1 / N2 / N3 + Cortes Congelados`**
   - *En `pg1435` (`Anexo B.5`):* Trazas normalizadas (35 %) usando tasa de aciertos, intentos hasta aprobar y tiempo medio por celda.
   - *Qué se hizo ([backend/internal/service/nivelCompetencia.go:58](file:///home/bryan/AVA/backend/internal/service/nivelCompetencia.go#L58)):* Se descartó el tiempo bruto entre apertura y ejecución de celda por su alto ruido (pestañas abiertas o trabajo en papel) y se sustituyó el conteo bruto de fallos por una rúbrica diagnóstica accionable **`N1 / N2 / N3`** (`nil` si `Vistos < 3`) basada en **cobertura (`Resueltos/Vistos`)**, **costo normalizado (`Fallos/max(Resueltos,1) < 2.0`, calibrado con 696 intentos reales)** y **abandonos (`sin_validar`)**, filtrando plantillas vacías (`NotImplementedError`) e incorporando instantáneas `corte_competencia`.

6. **Trazabilidad del Tutor IA Socrático**
   - *En `pg1435` (`A4.3`, `Anexo B.5`):* Persistencia de consultas al asistente junto con las trazas para el 15 % de evidencias complementarias.
   - *Qué se hizo ([backend/pkg/tutor/](file:///home/bryan/AVA/backend/pkg/tutor), [PENDIENTE_TUTOR_IA.md](file:///home/bryan/AVA/PENDIENTE_TUTOR_IA.md)):* Se priorizó el blindaje pedagógico y operativo en aula (bloqueo de celdas con `assert`, diálogo socrático de 5 pasos sin regalar código, cuota de 5 preguntas en `work/.ava_tutor/estado.json` y failover en 500 ms de `gemini-3.5-flash` a `flash-lite`). La tabla SQL `tutor_consultas` quedó documentada como mejora acotada, mientras que el uso pedagógico del Tutor IA se capturó empíricamente en el cuestionario de cierre (`Secciones 3.3 y 3.4`: **84.6 % de adopción**).

7. **Cobertura y dosificación de cuadernillos: `12 de 16 semanas` y ajuste ABP a `~35 minutos`**
   - *En `pg1435` (`A3.4`):* Cuadernos por unidad del curso.
   - *Qué se hizo ([docs/cuadernillos_semanas_7_a_16.md](file:///home/bryan/AVA/docs/cuadernillos_semanas_7_a_16.md)):* Se construyeron y verificaron automáticamente las **12 semanas nucleares** (`semana_01` a `semana_12`, desde fundamentos y pseudocódigo hasta `NumPy`, `Pandas`, `Matplotlib`, POO y UML). Tras la retroalimentación docente sobre la carga de las semanas 1–2 (84–94 min), las semanas 3 a 12 se rediseñaron a sesiones prácticas ABP de **~35 minutos** verificadas con `estimar_tiempo.py`, quedando pendientes las semanas 13 a 16.

### 4.2 Ajustes Metodológicos e Instrumentales en la Evaluación (`Fase 4 / OE4`)
*(Actualizados tras auditar los cuestionarios reales de `/home/bryan/test` — corrige el supuesto previo de `RUTA_SUSTENTACION_AVA.md`, donde aún no se habían incorporado estos archivos)*

8. **Ejecución real del diseño cuasi-experimental con Grupo Control Concurrente (`n = 13 AVA` vs. `n = 8 Control`)**
   - A diferencia de lo que figuraba cuando el repositorio de código se revisó aislado, **sí se aplicaron los instrumentos Pre-test (`19/08/2026`, `n = 29`) y Post-test + Percepción (`23/11/2026`, `n = 21`: `13` Experimental AVA y `8` Control Tradicional)** sobre la cohorte `2026-2`, con equivalencia inicial verificada (`47.7 %` vs. `47.2 %`).

9. **Formato psicométrico del Pre-Test y Post-Test: de `rúbrica abierta 0–3 pts con formato idéntico` a `pruebas objetivas equivalentes por dominio normalizables a [0, 1] y [0, 3]`**
   - *En `pg1435` (`Anexo B.3` y `B.5`):* Mismo formato pre/post calificado con rúbrica de 0 a 3 puntos por microcompetencia.
   - *Qué se aplicó en [test/](file:///home/bryan/test):* Ítems objetivos de selección múltiple con opción anti-adivinación *"No sé / no respondo"*: un **Pre-test diagnóstico de entrada (`36 ítems / 36 pts`)** centrado en lógica, trazas, diagramas, ordenamiento y álgebra vectorial base, y un **Post-test de cierre contextualizado a Ingeniería en IA (`25 ítems / 32 pts`)** con bloque puente de comparación (`P1`–`P5`) y cobertura progresiva de las semanas 1 a 12 (`P6`–`P25`, incluyendo `mCC87`, `mCP17` y `mCC103`).
   - *Tratamiento metodológico riguroso para el libro:*
     1. Mapear explícitamente cada ítem del Pre-test y del Post-test a su microcompetencia (`mCC87`, `mCP17`, `mCC103`) y **normalizar las proporciones de acierto a escala `[0, 1]` (para Hake $g$) y `[0, 3]` (equivalente continuo/ordinal de la escala `0–3` del `Anexo B.5`)**.
     2. **Recalificar por script desde las respuestas crudas** los 3 ítems del Pre-test donde la clave configurada en Google Forms difería de la ejecución estricta en Python (`Pregunta 11` por indentación en la imagen de `acumulador`, `Pregunta 12` donde `x = 10` imprime `B`, y `Pregunta 16` donde `b = "0"` imprime `Variable B`), reportando tanto el puntaje crudo del formulario como el recalificado limpio.

10. **Doble nivel de medición de Percepción y nota de transparencia sobre ramificación en Sección `3C`**
    - Se combinó una **micro-valoración semanal in-app** (`/panel/valorar/<codigo>` en `cuadernillo_ratings`, que captura en caliente percepción, tiempo y causa de freno incluso en estudiantes que no entregaron) con el **Cuestionario final comparativo de Satisfacción y Percepción** aplicado a ambos grupos (`13 AVA + 8 Control`), que incluye el **ítem 13 explícito sobre Efecto Novedad (`Anexo B.4`)** y las 3 preguntas abiertas (`4.1`–`4.3`).
    - *Nota metodológica obligatoria al reportar `3C`:* en el formulario PDF ([pág. 11](file:///home/bryan/test/Cuestionario%20de%20Satisfacci%C3%B3n%20y%20Percepci%C3%B3n%20%E2%80%94%20Algoritmos%20y%20Programaci%C3%B3n%20%28UIS%29.pdf)), la pregunta `12` (`3.4 Tutor IA`) tenía configurado el salto `Ir a la pregunta 16`, por lo que los `11` estudiantes que sí usaron el Tutor IA pasaron directo a las preguntas abiertas (`4.1`–`4.3`) y la sub-sección `3C` (`3.5`–`3.7`) solo registró a los `2` estudiantes que no usaron el Tutor IA ($n = 2$, calificación de institucionalización `8/10` y `9/10`).

11. **Recolección digital integrada del Consentimiento Informado (Ley 1581/2012)**
    - En lugar de formatos impresos separados, la autorización expresa bajo **Ley 1581 de 2012 y Decreto 1377 de 2013** se integró como requisito obligatorio al inicio de los tres instrumentos digitales (Pre-test, Post-test y Percepción), logrando `100 %` de cobertura verificable sobre los participantes analizados.

---

## 5. Uso Rápido de `Graphify` en el Proyecto AVA

El grafo de conocimiento local del código y esquemas SQL de [AVA](file:///home/bryan/AVA) quedó instalado y configurado para **Antigravity** (`.agents/rules/graphify.md`, `.agents/workflows/graphify.md` y skill global en `~/.gemini/config/skills/graphify/SKILL.md`), excluido en `.git/info/exclude` para mantener limpio el árbol Git de `AVA`.

- **Archivos generados:**
  - Grafo consultable: [graph.json](file:///home/bryan/AVA/graphify-out/graph.json) (`2.449 nodos`, `5.262 aristas`, `143 comunidades`)
  - Reporte arquitectónico: [GRAPH_REPORT.md](file:///home/bryan/AVA/graphify-out/GRAPH_REPORT.md)
  - Mapa visual interactivo: [graph.html](file:///home/bryan/AVA/graphify-out/graph.html)

- **Comandos rápidos para localizar cualquier símbolo, flujo o impacto en milisegundos:**
```bash
# 1. Ubicar definición exacta (archivo y línea) de cualquier función, clase o handler
~/.local/bin/graphify def NivelCompetencia --graph /home/bryan/AVA/graphify-out/graph.json
~/.local/bin/graphify def LTIRoleAuthenticator --graph /home/bryan/AVA/graphify-out/graph.json

# 2. Ver todas las conexiones entrantes y salientes de un componente
~/.local/bin/graphify explain "ConfigureRouter()" --graph /home/bryan/AVA/graphify-out/graph.json

# 3. Listar símbolos y líneas de un archivo completo
~/.local/bin/graphify outline backend/internal/handler/panelDocenteHandler.go --graph /home/bryan/AVA/graphify-out/graph.json

# 4. Consultar quién llama a una función o qué tests la ejercitan
~/.local/bin/graphify callers NivelCompetencia --graph /home/bryan/AVA/graphify-out/graph.json
~/.local/bin/graphify tests NivelCompetencia --graph /home/bryan/AVA/graphify-out/graph.json

# 5. Actualizar incrementalmente el grafo tras editar código en AVA (0 costo de API)
~/.local/bin/graphify update /home/bryan/AVA
```
