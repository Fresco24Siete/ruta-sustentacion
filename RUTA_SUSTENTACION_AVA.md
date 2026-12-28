# Ruta de Preparación y Auditoría para Sustentación — Proyecto AVA (Plan Oficial EISI `pg1435`)

**Proyecto oficial EISI:** *Diseño, implementación y evaluación de un Ambiente Virtual de Aprendizaje (AVA) en Moodle-UIS con notebooks interactivos, autocalificación e inteligencia artificial para el curso de Algoritmos y Programación del programa de Ingeniería en Inteligencia Artificial*  
**Código del curso:** `41333 — Algoritmos y Programación` (2.º semestre de Ingeniería en Inteligencia Artificial)  
**Modalidad:** Práctica en la Docencia — Entidad interesada: **EISI - UIS**  
**Autores:** Diego Alejandro López Camacho (2200162) y Bryan Andrey Silva Vergel (2221102)  
**Director:** Jheyston Omar Serrano Luna, MSc  
**Plan oficial auditado:** [EISI_2026-05-30_14-31-33_pg1435.pdf](file:///home/bryan/AVA/planandruta/EISI_2026-05-30_14-31-33_pg1435.pdf) *(presentado el 25 de mayo de 2026, radicado `pg1435`)* contrastado contra el repositorio en producción (`HEAD b5821e2`).

> [!IMPORTANT]
> **Puntos Clave del Plan Oficial EISI (`pg1435`) para el Día de la Sustentación**
> El jurado te evaluará contra el **Plan Oficial EISI (`EISI_2026-05-30_14-31-33_pg1435.pdf`)**. Ten siempre presentes estos 4 ejes oficiales:
> 1. **Cifras del problema:** El Plan EISI usa **datos reales oficiales de DARA-UIS (5.113 registros, 2015-1 a 2025-2)**: pérdida de **7.8 %** en *Fundamentos de Programación (`22948`)* y **9.4 %** en *POO (`22951`)*, con promedios **3.90 y 3.87 ($\sigma \approx 0.9$)** que rozan el 3.0, frente a **1.9 % de pérdida y promedio 4.23** en *Programación en la Web (`22967`)*.
> 2. **Objetivos Específicos (`OE1`–`OE4`):** En el Plan EISI siguen el ciclo clásico de ingeniería de sistemas: **OE1 Analizar Moodle-UIS**, **OE2 Establecer Requerimientos (SRS)**, **OE3 Construir la arquitectura seleccionando y justificando las tecnologías durante el proyecto (`A3.2`)** y **OE4 Evaluar en la cohorte 2026-2**.
> 3. **Libertad tecnológica oficial (`A3.2`):** El Plan EISI deja explícito que las herramientas concretas se eligen y justifican en la **Fase 3 (`A3.2`)**. Por tanto, haber elegido Docker + `nbexchange` + Go + PostgreSQL + Gemini + paneles propios Tornado + `ava_motor`/`pseudo_uis` **cumple literalmente el Plan EISI**.
> 4. **Microcompetencias oficiales:** El Plan EISI compromete **4 microcompetencias** del PEP (**`mCC87`**, **`mCP17`**, **`mCC103`** y **`mCP88`**).

---

## 1. Veredicto Ejecutivo de Cumplimiento frente al Plan Oficial EISI

**Diagnóstico global:** Frente al Plan Oficial EISI (`pg1435`), el proyecto **encaja directamente con lo comprometido**, porque toda la arquitectura construida en `/home/bryan/AVA` responde a la **Actividad `A3.2` (selección y justificación tecnológica en ejecución)** y a **`A3.3`–`A3.5` (construcción, contenidos y pruebas de aceptación)**. Los puntos que realmente quedaron **distintos o parciales** frente a lo escrito en `pg1435` se concentran en **7 aspectos muy concretos y fáciles de defender** si los conoces con precisión (detallados en la Sección 3).

| Objetivo Específico del Plan Oficial EISI (`pg1435`) | Nivel de cumplimiento | Estado real (Repositorio + Evidencia Documental) |
|---|---|---|
| **OE1 — Analizar funcionalidades de Moodle-UIS pertinentes al curso 41333** *(capacidades nativas, limitaciones, puntos de extensión DSI y brechas frente a microcompetencias)* | **Cumplido técnicamente (~90 %)** *(verificar soporte formal en el libro)* | La caracterización técnica real de Moodle-UIS (`lms.uis.edu.co`), sus capacidades LTI y las brechas que motivaron la arquitectura externa están documentadas en [ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md), [flujo_actual_ava.md](file:///home/bryan/AVA/docs/flujo_actual_ava.md) y [PENDIENTES_AVA.md](file:///home/bryan/AVA/PENDIENTES_AVA.md). *(Nota: el entregable documental «Informe F1 + Acta de validación con DSI» no está como PDF suelto en el repo; debe estar reflejado en el capítulo correspondiente de tu libro de grado).* |
| **OE2 — Establecer requerimientos funcionales (RF), no funcionales (RNF) y complementarios** *(con criterios de aceptación y trazabilidad a microcompetencias)* | **Cumplido en contratos y pruebas (~90 %)** *(verificar SRS formal en el libro)* | Los contratos, reglas de seguridad (Ley 1581/2012, aislamiento, tokens), criterios de aceptación y mapeo a microcompetencias están implementados y verificados automáticamente en [CONTRATO_JSON_BACKEND.md](file:///home/bryan/AVA/CONTRATO_JSON_BACKEND.md), [API.md](file:///home/bryan/AVA/docs/API.md), [modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md) y [validacion_fase7.md](file:///home/bryan/AVA/docs/validacion_fase7.md) (`71/71` tests backend, `15/15` JS, `13/13` Fase 7). *(El documento «SRS formal con tabla RF/RNF» debe ir en tu libro de grado).* |
| **OE3 — Construir la arquitectura del AVA sobre Moodle-UIS** *(integrando aprendizaje interactivo, autocalificación, asistencia IA y analítica seleccionados durante el proyecto)* | **Cumplido con alta solvencia de ingeniería (~90 %)** | Stack completo en producción ([docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml), [instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh)): `Caddy`/túnel Tailscale + `JupyterHub 5.5.1` (`DockerSpawner`) + `nbgrader` + `nbexchange` HTTP + **12 cuadernillos semanales** (`semana_01` a `semana_12`, con `ava_motor.py` y `pseudo_uis.py`) + **Tutor IA Socrático** en Go con Gemini (`3.5-flash` / `flash-lite`) + PostgreSQL (`v2`–`v7`) + paneles nativos `/panel` y `/panel-docente`. *Diferencias puntuales:* LTI 1.1 en lugar de LTI 1.3/AGS, 12/16 semanas y sin persistencia SQL de chats del tutor. |
| **OE4 — Evaluar la contribución del AVA con la cohorte 2026-2** *(mediante instrumentos pre y post, trazas de interacción y grupo de comparación)* | **Parcial en repositorio / Piloto real ejecutado (~45 % en repo)** | Se completó el ensayo real contra `lms.uis.edu.co` ([ENSAYO_REAL_2026-08-23.md](file:///home/bryan/AVA/ENSAYO_REAL_2026-08-23.md)) y un **despliegue piloto real en producción en el curso `36074`** (18 estudiantes reales, 124 ingresos LTI, 696 intentos) con valoración de percepción in-app (`cuadernillo_ratings`) y soporte para congelar cortes (`corte_competencia`). **No están en el repo** los instrumentos pre/post externos (0–3 pts), los datos del grupo control ni el análisis Mann–Whitney / Wilcoxon / Hake / triangulación 50-35-15. |

### Arquitectura y Flujo del Proyecto: Lo Planteado en EISI `pg1435` vs. Lo Construido en `A3.1`–`A3.5`

```mermaid
flowchart LR
    subgraph EISI["Marco Comprometido en el Plan EISI (pg1435)"]
        E1["F1 (OE1): Análisis Moodle-UIS y brechas"] --> E2["F2 (OE2): SRS (RF, RNF, Complementarios) y trazabilidad"]
        E2 --> E3["F3 (OE3): Arquitectura C4 + Selección Tecnológica (A3.2) + LTI 1.3/AGS + Cuadernos + Tutor LLM + Analítica"]
        E3 --> E4["F4 (OE4): Cohorte 2026-2 (Experimental vs Control) + Triangulación 50% Pre/Post · 35% Trazas · 15% Compl."]
    end

    subgraph AVA["Materialización Técnica Real en /home/bryan/AVA"]
        R1["Moodle-UIS (lms.uis.edu.co) → Lanzamiento LTI 1.1 (OAuth 1.0a)"]
        R2["Caddy TLS / Tailscale Funnel → JupyterHub 5.5.1 + DockerSpawner (Imagen Alumno separada de Docente)"]
        R3["Cuadernillos Semanas 01–12: nbgrader + nbexchange HTTP + ava_motor (XP/Quices/AST/SHA-256) + pseudo_uis"]
        R4["Backend Go 1.25 (Gin/sqlx + Tokens HMAC) + Tutor IA Gemini (3.5-flash → flash-lite) + PostgreSQL 16 (N1/N2/N3)"]
        R5["Paneles Nativos Tornado (/panel y /panel-docente) + Piloto Real Curso 36074 (18 alumnos, 696 intentos)"]
        R1 --> R2 --> R3 --> R4 --> R5
    end
```

---

## 2. Las 18 Actividades y los Entregables del Plan Oficial EISI (`Tabla 2` y `Figura 2`)

El Plan Oficial EISI define **4 Fases, 4 Hitos y 18 Actividades (`A1.1` a `A4.5`)** distribuidas en **16 semanas** (3 de agosto al 20 de noviembre de 2026). Aquí tienes qué pedía cada una y cuál es su estado exacto:

| Fase / Hito EISI | ID y Actividad definida en el Plan EISI (`Tabla 2` y Gantt `Fig. 2`) | Semanas Gantt | Estado Real | Evidencia en el Proyecto / Observación para Sustentación |
|---|---|---|---|---|
| **F1 — Análisis de Moodle-UIS (OE1)**<br>*Hito F1 (Sem. 4): Caracterización aprobada y validada con DSI* | **A1.1** Caracterización funcional de Moodle-UIS pertinente al curso. | Sem. 1–2 | **Cumplida** | Constatado que Moodle-UIS gestiona matrícula, SSO LTI y gradebook, pero carece de ejecución interactiva Python con trazas por celda ([ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md)). |
| | **A1.2** Inventario de puntos de extensión, plugins disponibles y políticas de la DSI. | Sem. 1–2 | **Cumplida (clave técnica)** | Se verificó en `lms.uis.edu.co` que **Herramienta Externa LTI 1.1** está habilitada directamente por curso sin requerir registro global OIDC/JWKS ante DSI ([flujo_actual_ava.md](file:///home/bryan/AVA/docs/flujo_actual_ava.md#L16-L38)). *(Verificar si tienen acta/correo DSI para anexar al libro).* |
| | **A1.3** Mapeo de microcompetencias del curso 41333 contra las capacidades de la plataforma. | Sem. 2–3 | **Cumplida** | Mapeo de las microcompetencias del PEP contra actividades evaluables en [modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md) y [competencias.json](file:///home/bryan/AVA/notebook/cuadernillos/competencias.json). |
| | **A1.4** Identificación de brechas entre lo que Moodle-UIS ofrece y lo que el curso requiere. | Sem. 3 | **Cumplida** | Brechas identificadas y cerradas: ejecución Python reproducible, transición pseudocódigo → código, autocalificación con retroalimentación inmediata, tutoría socrática sin regalar código y analítica por microcompetencia. |
| **F2 — Requerimientos del AVA (OE2)**<br>*Hito F2 (Sem. 6): Documento SRS aprobado por el director* | **A2.1** Elicitación de requerimientos funcionales (RF). | Sem. 3–4 | **Cumplida en software** | Materializados en los 11 endpoints del backend ([route.go](file:///home/bryan/AVA/backend/internal/server/router/route.go)), flujos de publicación/entrega/calificación ([NBEXCHANGE.md](file:///home/bryan/AVA/NBEXCHANGE.md)), paneles y Tutor IA. *(Asegurar tabla formal RF en el libro).* |
| | **A2.2** Definición de requerimientos no funcionales (RNF: usabilidad, rendimiento, seguridad, protección de datos Ley 1581/2012). | Sem. 3–4 | **Cumplida con creces** | Límites RAM por contenedor (`768M`/`1536M`), `idle-culler` (3600s), red aislada `backend_db_net` (`internal: true`), separación de imágenes alumno/docente, tokens HMAC-SHA256 en tiempo constante, XSRF y custodia local en PostgreSQL. |
| | **A2.3** Definición de requerimientos complementarios (pedagógicos, gobernanza institucional, gamificación y analítica). | Sem. 4–5 | **Cumplida** | Reglas pedagógicas ABP (~35 min por cuadernillo en [estimar_tiempo.py](file:///home/bryan/AVA/notebook/cuadernillos/estimar_tiempo.py)), gamificación formativa sin castigo (XP/insignias separadas de la nota en [ava_motor.py](file:///home/bryan/AVA/notebook/cuadernillos/motor/ava_motor.py)) y reglas psicométricas de analítica (`MinimoEvidencia = 3`, `en_alcance`). |
| | **A2.4** Criterios de aceptación y trazabilidad RF/RNF ↔ microcompetencias. | Sem. 4–5 | **Cumplida** | Contratos verificables automatizados en [CONTRATO_JSON_BACKEND.md](file:///home/bryan/AVA/CONTRATO_JSON_BACKEND.md), [build.py](file:///home/bryan/AVA/notebook/cuadernillos/build.py), [verificar.py](file:///home/bryan/AVA/notebook/cuadernillos/verificar.py) y suites de pruebas de [validacion_fase7.md](file:///home/bryan/AVA/docs/validacion_fase7.md). |
| **F3 — Construcción del AVA (OE3)**<br>*Hito F3 (Sem. 11): AVA funcional verificado extremo a extremo* | **A3.1** Diseño arquitectónico (modelo C4 niveles de contexto y contenedores). | Sem. 4–5 | **Cumplida** | Arquitectura de contenedores y flujos documentada en [ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md) y [docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml) (5 contenedores base + contenedores dinámicos por usuario). |
| | **A3.2** Selección y justificación tecnológica (entorno interactivo, autocalificación, lenguaje backend, BD, asistente IA). | Sem. 5–6 | **Cumplida al 100 %** | Selección justificada y desplegada: `JupyterHub 5.5.1 + nbclassic + DockerSpawner`, `nbgrader 0.8.5 + nbexchange 2.0.2`, **Go 1.25 (`Gin` + `sqlx`)**, **PostgreSQL 16**, **Google Gemini (`3.5-flash` + failover `3.5-flash-lite`)** y paneles nativos Tornado. |
| | **A3.3** Construcción del aula virtual, integración LTI 1.3, autocalificación y analítica. | Sem. 6–9 | **Cumplida con ajuste en LTI** | Integrada con Moodle-UIS vía **LTI 1.1** (no LTI 1.3/AGS; ver Cambio 1 y 2), autocalificación completa con subida automática de notas al panel del AVA y motor analítico N1/N2/N3 operativo. |
| | **A3.4** Producción de contenidos didácticos articulados a las microcompetencias. | Sem. 7–10 | **Cumplida al 75 % (12/16 sem.)** | Construidos, etiquetados y verificados los cuadernillos **`semana_01` a `semana_12`** (44 ejercicios calificables + quices + `pseudo_uis.py` + diagramas SVG). **Quedaron pendientes `semana_13` a `semana_16`**. |
| | **A3.5** Pruebas de integración y de aceptación contra los criterios de la Fase 2. | Sem. 10–11 | **Sobresaliente** | Documentado en [INFORME_TELEMETRIA.md](file:///home/bryan/AVA/INFORME_TELEMETRIA.md) (`79/79`), [ENSAYO_REAL_2026-08-23.md](file:///home/bryan/AVA/ENSAYO_REAL_2026-08-23.md) (ensayo real en `lms.uis.edu.co`, 9/11 hallazgos corregidos el mismo día) y [validacion_fase7.md](file:///home/bryan/AVA/docs/validacion_fase7.md) (`71/71` backend, `15/15` JS, `13/13` Fase 7). |
| **F4 — Evaluación del AVA (OE4)**<br>*Hito F4 (Sem. 16, 20/11/2026): Informe final de evaluación* | **A4.1** Despliegue del AVA con la cohorte 2026-2 (grupo intervenido) y aula de comparación (grupo control). | Sem. 8 | **Parcial (piloto real sin grupo control en repo)** | Desplegado en producción real en el curso `36074` (`jupyteruisproyecto.duckdns.org`, **18 estudiantes reales, 124 ingresos LTI**). No hay registro de grupo control en el repositorio. |
| | **A4.2** Aplicación de instrumentos pre y post de microcompetencias y percepción, validados por jueces expertos. | Sem. 9 *(pre)* / Sem. 16 *(post)* | **Parcial (percepción in-app + soporte de cortes)** | Percepción implementada por cuadernillo en `/panel/valorar/<codigo>` (`cuadernillo_ratings`). Soporte para cortes pre/post implementado en `corte_competencia` (`POST /panel-docente/corte`). Sin pruebas externas 0–3 pts en el repo. |
| | **A4.3** Recolección continua de trazas del entorno (intentos, tiempos, errores, uso del asistente). | Sem. 10–15 | **Cumplida en intentos/errores; sin trazas SQL del tutor** | Se recolectaron **696 intentos reales** con sus errores y abandonos (`sin_validar`) y autorreporte de tiempo en `cuadernillo_ratings`. Las consultas al Tutor IA aún no se persisten en PostgreSQL. |
| | **A4.4** Análisis estadístico no paramétrico, ganancia normalizada de Hake y triangulación pre/post/trazas por microcompetencia. | Sem. 15–16 | **Pendiente en repo (análisis empírico de calibración hecho)** | En el repo se realizó análisis empírico sobre las 696 trazas reales para calibrar `CostoN3 = 2.0` y corregir el filtro de `NotImplementedError` ([modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md)), pero no figura el contraste Mann–Whitney / Wilcoxon / Hake. |
| | **A4.5** Redacción del informe final, conclusiones y recomendaciones para institucionalización. | Sem. 15–16 | **En cierre (Libro + Sustentación)** | Insumos técnicos, manual de despliegue ([GUIA_PROFESOR.md](file:///home/bryan/AVA/servidor/GUIA_PROFESOR.md), [instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh)) y recomendaciones listas en [PENDIENTES_AVA.md](file:///home/bryan/AVA/PENDIENTES_AVA.md) y [AUDITORIA_AVA.md](file:///home/bryan/AVA/AUDITORIA_AVA.md). |

---

## 3. Qué Quedó Distinto al Plan Oficial EISI (Los 7 Puntos Exactos y Cómo Defenderlos)

Como el Plan Oficial EISI dejó abierta la elección de herramientas para la Fase 3 (`A3.2`), **estos 7 puntos son los ajustes concretos respecto a `pg1435`** que debes saber justificar con total naturalidad:

### 1. Protocolo LTI: De `LTI 1.3 Advantage` (`§4.6`, `§4.8`, `A3.3`) a `LTI 1.1 (OAuth 1.0a)`
- **En el Plan EISI:** Se menciona explícitamente conectar Moodle-UIS mediante **LTI 1.3 / LTI Advantage**.
- **En el proyecto real ([hub_config/jupyterhub_config.py](file:///home/bryan/AVA/hub_config/jupyterhub_config.py#L12-L185)):** Aunque se instaló `jupyterhub-ltiauthenticator 1.6.3` (que incluye `lti11` y `lti13`), la conexión con `lms.uis.edu.co` se cableó con **`LTI11Authenticator`** (`/hub/lti/launch` firmado con OAuth 1.0a HMAC-SHA1).
- **Respuesta para el jurado:** *"Precisamente como resultado de la Fase 1 (OE1 — Análisis de Moodle-UIS y políticas DSI), identificamos que LTI 1.3 requiere registrar globalmente claves RSA/JWKS y `client_id` OIDC en la administración central del LMS institucional, mientras que Moodle-UIS habilita de forma nativa e inmediata herramientas externas **LTI 1.1** a nivel de curso. Elegir LTI 1.1 destrabó el despliegue real con estudiantes —probado en más de 124 lanzamientos reales sin fallos—, asegurando el canal externo con TLS (Caddy) y reforzando toda la autorización interna con tokens propios firmados con HMAC-SHA256 (`metricstoken.go`)."*

### 2. Retorno de Calificaciones: De `AGS al Gradebook de Moodle` (`§1`, `§4.6`) a `Publicación Automática en el Panel AVA + Persistencia Lista para Basic Outcomes`
- **En el Plan EISI:** Retorno automático de calificaciones al libro de notas de Moodle mediante **AGS** sin scripts ad-hoc.
- **En el proyecto real ([notebook/admin_bridge.py](file:///home/bryan/AVA/notebook/admin_bridge.py), [notebook/registrar_notas.py](file:///home/bryan/AVA/notebook/registrar_notas.py)):** Al usar LTI 1.1, el servicio equivalente de Moodle es **LTI 1.1 Basic Outcomes (`replaceResult`)**, no AGS. El sistema ya captura y persiste `lis_result_sourcedid`, `lis_outcome_service_url` y `cuadernillo_notas.enviado_a_moodle_en`, y además **automatizó al 100 % el paso de notas desde `nbgrader` hacia los paneles del estudiante (`/panel`) y del docente (`/panel-docente`)** en cuanto el profesor pulsa *Autograde*. Sin embargo, no envía aún el `POST` de nota a Moodle.
- **Respuesta para el jurado:** *"En LTI, cada actividad configurada en Moodle posee una sola columna en el libro de calificaciones (`lis_result_sourcedid`). Como el curso real se montó con un único enlace LTI de entrada al AVA para dar al estudiante una experiencia unificada en `/panel`, enviar la nota de la Semana 2 habría sobrescrito la calificación de la Semana 1. Por eso automatizamos la entrega inmediata de notas y retroalimentación HTML dentro del panel del AVA y dejamos persistidos los identificadores de Outcomes en PostgreSQL, documentando en la guía docente que para sincronizar con el gradebook de Moodle basta crear un enlace LTI por cuadernillo."*

### 3. Infraestructura: De `Servidor Institucional DSI de 250 GB RAM` (`Tabla 5`) a `Stack Portátil Docker Compose (VPS Nube o Servidor Físico con Tailscale Funnel)`
- **En el Plan EISI:** Presupuesto e infraestructura apoyados en el servidor institucional de 250 GB RAM administrado por la DSI.
- **En el proyecto real ([docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml), [servidor/instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh), [servidor/GUIA_PROFESOR.md](file:///home/bryan/AVA/servidor/GUIA_PROFESOR.md)):** El AVA se empaquetó en un stack autónomo Docker Compose operable en dos modos: **modo público con dominio + Caddy Let's Encrypt** (usado en el ensayo sobre GCP y en el piloto real sobre Hetzner `jupyteruisproyecto.duckdns.org` conectado a `lms.uis.edu.co`) y **modo túnel con Tailscale Funnel** (`servidor/Caddyfile.tunel` + indicador gráfico GNOME `ava_indicador.py`), capaz de correr en un servidor de laboratorio o equipo Linux del profesor detrás de NAT sin pedir apertura de puertos a la DSI.
- **Respuesta para el jurado:** *"Empaquetar todo en Docker Compose con aislamiento de redes y soporte dual (dominio público o túnel Tailscale Funnel) eliminó la dependencia de ventanas de mantenimiento de la DSI para iterar durante el semestre y deja además el producto listo para migrarse en minutos a cualquier VM institucional de la Escuela ejecutando un solo comando (`instalar.sh`)."*

### 4. Microcompetencias Medidas por Trazas: De `4 comprometidas en Anexo B.6` (`mCC87`, `mCP17`, `mCC103`, `mCP88`) a `3 medidas automáticamente + mCP88 excluida por validez de constructo`
- **En el Plan EISI (`Resumen`, `§1`, `Anexo B.6`):** Se comprometen 4 microcompetencias oficiales del PEP:
  - **`mCC87`** (Cognitiva — modelado del problema: variables y aspectos relevantes).
  - **`mCP17`** (Procedimental — conocimientos matemáticos usando programación).
  - **`mCC103`** (Cognitiva — reconocer problemas susceptibles de tratamiento algorítmico).
  - **`mCP88`** (Procedimental — investigar y seleccionar fuentes confiables de información).
- **En el proyecto real ([docs/modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md), `migracion_v5..v7.sql`, [competencias.json](file:///home/bryan/AVA/notebook/cuadernillos/competencias.json)):**
  - La tabla `competencias` incluye los 7 indicadores del microcurrículo (`I1`–`I7`), dejando en `en_alcance = TRUE` las **3 microcompetencias medibles objetivamente con ejecución de código**: **`mCC87` (`I3`, 47 relaciones en las 12 semanas)**, **`mCP17` (`I1`, 18 relaciones, cuya descripción se alineó al PEP en `migracion_v6.sql`)** y **`mCC103` (`I4`, 4 relaciones en semanas 11 y 12 mediante problemas de prosa organizacional con ruido numérico)**.
  - **`mCP88` (`I7`)** entró inicialmente en alcance en `migracion_v5.sql`, pero fue pasada explícitamente a **`en_alcance = FALSE` en `migracion_v7.sql` (23-sep-2026)**.
- **Respuesta para el jurado:** *"Al contrastar `mCP88` (investigar y seleccionar fuentes confiables) contra lo que ocurre en un cuaderno autocalificado de programación, comprobamos que ningún `assert` de Python puede verificar honestamente calidad bibliográfica, y poner un quiz de «¿leíste el enlace?» habría violado tanto nuestro umbral de `MinimoEvidencia = 3` como la separación entre práctica lúdica y telemetría. Por rigor metodológico y validez de constructo marcamos `mCP88` como no medible por trazas automáticas (`en_alcance = FALSE`), evaluable mediante rúbrica documental/autorreporte, evitando contaminar el panel docente con un indicador artificial."*

### 5. Cálculo de Microcompetencias: De la `Suma Ponderada 50 % / 35 % / 15 %` (`Anexo B.5`) al `Algoritmo Diagnóstico N1 / N2 / N3 en Go` (`nivelCompetencia.go`)
- **En el Plan EISI (`Anexo B.5`):** Puntaje consolidado por microcompetencia = **50 %** instrumento pre/post (rúbrica 0–3 pts) + **35 %** trazas del entorno (tasa de aciertos, intentos hasta aprobar y **tiempo medio por celda**, escala 0–1) + **15 %** evidencias complementarias (análisis estático del código, validación de fuentes en texto y **uso pedagógico del asistente IA**).
- **En el proyecto real ([backend/internal/service/nivelCompetencia.go](file:///home/bryan/AVA/backend/internal/service/nivelCompetencia.go)):** El software materializa y perfecciona el **componente automatizado de trazas del entorno** clasificando a cada estudiante en niveles discretos accionables **`N1 / N2 / N3`** (o `nil` si `Vistos < 3`) a partir de **`cobertura` (`Resueltos/Vistos`), `costo` (`Fallos/max(Resueltos, 1)`) y `abandonos` (`sin_validar`)**, filtrando intentos vacíos de plantilla (`NotImplementedError`). **Descartó el tiempo por celda** del cálculo automático y dejó el endpoint de instantáneas **`corte_competencia` (`POST /internal/curso/:curso/corte`)** para congelar las trazas en el pre y el post.
- **Respuesta para el jurado:** *"En operación real vimos dos fenómenos en las trazas: primero, el tiempo entre apertura y validación de una celda tiene enorme ruido porque el estudiante deja la pestaña abierta o razona en papel; segundo, contar fallos brutos castiga al estudiante persistente que intenta muchos ejercicios. Por eso refinamos el motor en vivo hacia una rúbrica diagnóstica de tres niveles (N1/N2/N3) basada en cobertura, costo normalizado por ejercicio resuelto (`< 2.0` calibrado con las 696 trazas reales) y abandonos (`sin_validar`), e implementamos la tabla `corte_competencia` para tomar las fotos congeladas que alimentan la triangulación metodológica con pruebas externas."*

### 6. Trazabilidad del Tutor IA en Base de Datos (`§1`, `A4.3`, `Anexo B.5`)
- **En el Plan EISI:** Las solicitudes al asistente con IA se persisten junto con las demás trazas para analizar su uso pedagógico por microcompetencia.
- **En el proyecto real ([backend/internal/handler/tutorHub.go](file:///home/bryan/AVA/backend/internal/handler/tutorHub.go), [notebook/tutor_bridge.py](file:///home/bryan/AVA/notebook/tutor_bridge.py), [PENDIENTE_TUTOR_IA.md](file:///home/bryan/AVA/PENDIENTE_TUTOR_IA.md)):** El Tutor IA Socrático funciona en producción con `gemini-3.5-flash`, failover automático a `gemini-3.5-flash-lite`, barrera anti-fuga de `assert`, prompt socrático de 5 pasos y límite de **5 preguntas por cuadernillo** persistido en el volumen del estudiante (`/home/jovyan/work/.ava_tutor/estado.json`). **Lo que quedó pendiente** es escribir cada turno en una tabla `tutor_consultas` de PostgreSQL (y validar esa misma cuota de 5 preguntas dentro del backend Go).
- **Respuesta para el jurado:** *"En la construcción del asistente dimos prioridad a tres riesgos críticos en aula: que no revelara soluciones ni filtrara los `assert` del ejercicio, que mantuviera continuidad socrática entre turnos, y que no fallara cuando el modelo primario de Gemini presentaba saturación `503` (resuelto con failover en 500 ms a `flash-lite`). La persistencia relacional de las consultas del tutor en PostgreSQL para cruzarlas con `exercise_attempts` e imponer la cuota en Go quedó documentada como mejora inmediata y acotada en `PENDIENTE_TUTOR_IA.md`."*

### 7. Cobertura de Cuadernillos (`12 de 16 semanas`) y Alcance de la Evaluación Empírica (`OE4` / `Fase 4`)
- **En el Plan EISI:** Contenidos del curso completo y estudio cuasi-experimental en 2026-2 (~15 intervenidos vs. ~15 grupo control concurrente) con pre-test/post-test validados por expertos, Mann–Whitney, Wilcoxon, $r$ de Rosenthal, $\delta$ de Cliff, ganancia de Hake y dataset anonimizado.
- **En el repositorio:** **12 semanas completas construidas y verificadas automáticamente** (`semana_01` a `semana_12`, desde fundamentos y pseudocódigo hasta `NumPy`, `pandas`, `matplotlib`, POO y UML; faltan `semana_13` a `semana_16`), instrumento de percepción integrado por cuadernillo (`cuadernillo_ratings`), validación técnica integral (`A3.5`) y **piloto real en producción en el curso `36074`** (18 estudiantes, 124 lanzamientos LTI, 696 intentos). No reposan en Git los instrumentos externos pre/post ni datos de grupo control.
- **Respuesta para el jurado:** *(Si tienen resultados adicionales del semestre 2026-2 en el documento escrito de tesis, preséntalos).* Si el alcance cerró en los 12 cuadernillos + piloto real del curso `36074`: *"Durante el acompañamiento real al curso en Práctica en la Docencia, construimos y validamos automáticamente las 12 semanas nucleares del programa —ajustando además las semanas 3 a 12 a sesiones prácticas de ~35 minutos tras la retroalimentación docente— y desplegamos el AVA en producción real con 18 estudiantes (696 intentos recolectados). Ese piloto real validó la arquitectura de punta a punta y permitió calibrar empíricamente el motor de microcompetencias, dejando lista la herramienta de cortes (`corte_competencia`) y el generador declarativo para completar las 4 semanas finales y ejecutar el contraste cuasi-experimental con grupo control."*

---

## 4. Cómo Defender tus Decisiones Tecnológicas (`Actividad A3.2` del Plan EISI)

Un acierto enorme de tu Plan Oficial EISI es que dice textualmente que **en la Fase 3 (`A3.2`) ustedes eligen y justifican cada tecnología**. Ten lista esta tabla mental cuando te pregunten *«¿Por qué eligieron X en lugar de Y?»*:

| Componente (`A3.2`) | Tecnología elegida en AVA | Por qué se eligió frente a las alternativas (Justificación de Ingeniería) |
|---|---|---|
| **Entorno interactivo y multiusuario** | **JupyterHub 5.5.1 + `DockerSpawner` + `nbclassic` (`notebook<7`)** | Frente a *Google Colab* (efímero, sin LTI nativo y con IA que regala código completo) y frente a *TLJH* (usuarios compartiendo disco del host con riesgo de leer soluciones): `DockerSpawner` aísla memoria (`768M` alumno) y separa imágenes Docker (`Dockerfile` vs. `Dockerfile.docente`); `nbclassic` conserva compatibilidad limpia con `custom.js`, `ipywidgets 8` y `formgrader`. |
| **Autocalificación e intercambio** | **`nbgrader 0.8.5` + `nbexchange 2.0.2` HTTP + motor propio (`ava_motor.py` / `pseudo_uis.py`)** | Frente a *CodeRunner* en Moodle (caja negra sin narrativa literaria): `nbgrader` permite celdas visibles formativas + pruebas ocultas sumativas. Como contenedores separados no comparten carpeta `/exchange`, `nbexchange` resuelve entregas/recogidas por HTTP unificando el `user_id` numérico de LTI. `ava_motor` y `pseudo_uis` añaden práctica gamificada sin castigo y puente desde pseudocódigo UIS en un solo archivo `.ipynb`. |
| **Lenguaje del servicio (Backend)** | **Go 1.25 (`Gin` + `sqlx`)** | Compila a un binario estático ligero de bajo consumo de RAM, ideal para concurrencia no bloqueante (`goroutines` y canal semáforo para el pool de clientes LLM) atendiendo simultáneamente telemetría de celdas, paneles y consultas al Tutor IA. |
| **Motor de persistencia** | **PostgreSQL 16** (en red aislada `backend_db_net`) | Soporta simultáneamente escritura transaccional frecuente (*append-only* de intentos/errores e idempotencia `UPSERT`) y consultas analíticas agregadas (`JOIN` retroactivo de microcompetencias, `CONSTRAINT TRIGGER DEFERRABLE` y `JSONB` para cortes congelados), manteniendo **soberanía local de datos bajo la Ley 1581/2012**. |
| **Asistente conversacional IA** | **Google Gemini (`gemini-3.5-flash` + failover `gemini-3.5-flash-lite`)** | Baja latencia en español para diálogo socrático y bajo costo por token; el diseño con pool de 2 claves y conmutación automática en 500 ms a `flash-lite` ante congestión `503/429` garantiza alta disponibilidad en horario de laboratorio. |
| **Paneles de analítica y gamificación** | **Extensiones Tornado nativas (`/panel` y `/panel-docente`) + `ava_motor.py`** | Frente a un BI externo (*Metabase/Grafana*) o plugins *H5P* en Moodle: los paneles Tornado reutilizan la misma sesión autenticada LTI del usuario sin cuentas extra y cruzan en vivo **4 fuentes** (PostgreSQL + `nbexchange` + archivos `submitted/autograded` + `gradebook.db`). |

---

## 5. Mapa Maestro de Conceptos que Debes Comprender

Estudia cada término entendiendo **qué significa en teoría** y **dónde vive en tu proyecto**:

### Bloque A — Problema Institucional, Antecedentes y Pedagogía
1. **Diagnóstico Estadístico DARA-UIS (`Sección 2` y `Anexo A` del Plan EISI):** Como la 1.ª cohorte de Ing. en IA entró en `2025-2` y cursó `41333` apenas en `2026-1`, analizaste **5.113 registros oficiales DARA (2015-1 a 2025-2)** de Ing. de Sistemas: *Fundamentos (`22948`)* tiene **7.8 % de pérdida y promedio 3.90 ($\sigma = 0.91$)**; *POO (`22951`)* tiene **9.4 % de pérdida y promedio 3.87 ($\sigma = 0.85$)**; mientras *Programación Web (`22967`)* tiene **1.9 % de pérdida y promedio 4.23 ($\sigma = 0.60$)**. **Lectura clave:** el cuello de botella está en la **abstracción algorítmica**, donde una gran masa de estudiantes aprueba rozando el 3.0 sin dominio profundo de las microcompetencias.
2. **Antecedentes Colombianos y Locales UIS (`Sección 4.10` del Plan EISI):** Debes recordar que en la UIS ya existían trabajos de Moodle + gamificación en Ingeniería Química (*Termodinámica I* `[25]`, *Estequiometría* `[31]`, *Operaciones Unitarias II* `[32]`) y un trabajo EISI-UIS 2024 en *Estadística II* `[26]` (Moodle + cuadernos interactivos autocalificados). **Tu diferencial:** integrar en un solo ecosistema **cuadernos + autocalificación + gamificación + Tutor LLM socrático controlado + analítica trazada explícitamente a microcompetencias del PEP** en un curso de programación.
3. **Pensamiento Computacional (Wing, 2006) y Programación *Literate* (Knuth, 1984):** Pensamiento computacional es abstraer variables relevantes y descomponer problemas antes de codificar (`semana_02`, `semana_11`–`12`). Programación *literate* es entrelazar prosa explicativa, visualización y código ejecutable en un mismo documento (fundamento de Jupyter frente a jueces cerrados como *CodeRunner*).
4. **Aprendizaje Basado en Problemas — ABP (Barrows, 1986) y Lectura Matizada (Serevičienė et al., 2024):** El problema actúa como detonante del aprendizaje. Cita siempre el matiz del Plan EISI: en Serevičienė (2024) el método tradicional rindió un 13 % más en exámenes teóricos cerrados, pero el ABP obtuvo mayor nota integral (8.00 vs. 7.50) y favoreció especialmente a estudiantes con baja motivación inicial ($p = 0.056$).
5. **Tutoría Socrática y Andamiaje Progresivo (*Progressive Scaffolding*, Denny et al., 2024):** Mitiga el riesgo central de la IA generativa en programación (que el LLM sustituya el pensamiento del alumno entregándole el código). En AVA combina **3 pistas escalonadas estáticas** (`ava.pista`) en el cuadernillo con un **diálogo socrático en 5 pasos** en [prompt.go](file:///home/bryan/AVA/backend/pkg/tutor/prompt.go) que guía mediante preguntas y jamás escribe la solución.
6. **Taxonomía PEP de Microcompetencias (`mCC` vs. `mCP`) y Validez de Constructo:** En el PEP de Ingeniería en IA, **`mCC`** denota dominio **Cognitivo (*saber*)** (`mCC87` modelado de variables, `mCC103` abstracción de problemas algoritmizables) y **`mCP`** denota dominio **Procedimental (*saber hacer*)** (`mCP17` matemáticas en código, `mCP88` gestión de fuentes). La **validez de constructo** justifica medir con trazas automáticas solo `mCC87`, `mCP17` y `mCC103`, excluyendo `mCP88`.

### Bloque B — Interoperabilidad LTI, Redes Docker, Caddy y Seguridad Web
7. **LTI 1.1 (OAuth 1.0a + Basic Outcomes) vs. LTI 1.3 Advantage (OIDC + JWT RS256 + AGS):**
   - **LTI 1.1 (implementado):** Lanzamiento mediante `POST` HTML firmado con **OAuth 1.0a HMAC-SHA1** (secreto compartido `LTI_CLIENT_KEY`/`SECRET`, `oauth_timestamp`, `oauth_nonce`); devolución de notas mediante **Basic Outcomes** (`lis_result_sourcedid` + `lis_outcome_service_url`).
   - **LTI 1.3 Advantage (referenciado en Plan):** Flujo **OIDC** de 3 pasos con **JWT firmados con llaves RSA públicas/privadas (JWKS)** y servicios REST OAuth2 como **AGS** (*Assignment and Grade Services*).
8. **Reverse Proxy, Terminación TLS, Tailscale Funnel y `X-Forwarded-Proto`:**
   - **Caddy 2.8** gestiona HTTPS automático (ACME / Let's Encrypt) en modo público.
   - **Tailscale Funnel** expone de forma segura un servidor detrás de NAT hacia internet (`https://*.ts.net`) enviando tráfico local a `127.0.0.1:8081`.
   - **`X-Forwarded-Proto: https` ([servidor/Caddyfile.tunel](file:///home/bryan/AVA/servidor/Caddyfile.tunel)):** Indispensable cuando TLS termina en el túnel; sin esa cabecera, JupyterHub cree que la petición llegó por `http://` y falla la verificación de firma OAuth 1.0a de Moodle con `401 Invalid oauth_signature`.
9. **Seguridad en iframes, Cookies Cross-Site y Protección XSRF:**
   - `Content-Security-Policy: frame-ancestors 'self' https://lms.uis.edu.co` autoriza embeber en Moodle; cookies `SameSite=None; Secure` permiten mantener sesión dentro de iframe.
   - **XSRF (`_xsrf`):** Tornado valida que cada `POST` desde el navegador incluya el token `_xsrf` para impedir ataques *Cross-Site Request Forgery*.
10. **Topología de Redes Docker e `iptables` vs. `ufw`:** `moodle_jupyter_net` comunica Caddy, Hub, `nbexchange`, `api_go` y contenedores de usuarios; `backend_db_net` (`internal: true`) aísla PostgreSQL para que solo `api_go` pueda tocar la base de datos. Ningún servicio interno publica `ports:` al host porque Docker inyecta reglas `iptables` que se saltan el firewall `ufw`.

### Bloque C — JupyterHub, `nbgrader`, `nbexchange` y Extensiones Tornado
11. **Componentes de JupyterHub (`Authenticator`, `DockerSpawner`, `auth_state`, `idle-culler`):**
    - `LTIRoleAuthenticator` valida el login LTI, asigna rol (`admin=True` para docente; si un usuario cambia de rol destruye su contenedor previo para no dejar volúmenes privilegiados montados) y cifra el estado LTI en `auth_state` (`JUPYTERHUB_CRYPT_KEY`).
    - `SpawnerAva(DockerSpawner)` lanza contenedores desechables (`remove=True`) unidos a un volumen persistente por estudiante (`ava-trabajo-{username}`), registra el ingreso en Go y le inyecta su token HMAC de sesión.
    - `idle-culler` apaga contenedores tras 1 hora de inactividad (`3600s`).
12. **Ciclo de `nbgrader` y Doble Imagen Docker (`Dockerfile` vs. `Dockerfile.docente`):**
    - Ciclo: `source/` (con soluciones y `INICIO PRUEBAS OCULTAS`) → `Generate` → `release/` (limpio para el alumno) → `Release` → `Fetch` → `Submit` → `Collect` → `Autograde` (`gradebook.db`) → `Release Feedback` (HTML).
    - Separar `Dockerfile.docente` garantiza que `/opt/plantillas` (que contiene las soluciones) **jamás exista en el sistema de archivos del contenedor del estudiante**.
13. **Servicio HTTP `nbexchange` y Cliente Vendorizado (`notebook/nbexchange_cliente/`):** Sustituye el directorio compartido `/srv/nbgrader/exchange` por peticiones HTTP autenticadas contra JupyterHub. `UsuarioAva` ([nbexchange/nbexchange_config.py](file:///home/bryan/AVA/nbexchange/nbexchange_config.py)) extrae del `auth_state` el **`user_id` numérico de Moodle**, unificando la identidad entre entregas, `gradebook.db` y PostgreSQL. El cliente se vendorizó para no romper `nbgrader 0.8.5` / `nbclassic` y corregir el descarte silencioso de entregas tardías en `collect.py`.
14. **Bridges en Tornado y Captura de Telemetría/Abandonos en `custom.js`:**
    - `metrics_bridge.py`, `panel_bridge.py`, `panel_docente_bridge.py`, `admin_bridge.py` y `tutor_bridge.py` son extensiones `jupyter_server` sobre **Tornado** (`@web.authenticated`, `AsyncHTTPClient`), manteniendo tokens y llamadas internas fuera del alcance del navegador.
    - `custom.js` intercepta `execute.CodeCell` y `finished_execute.CodeCell`, guarda errores de celdas de solución en `localStorage`, los envía al correr `test_ejercicio_N`, y usa **`navigator.sendBeacon`** en `beforeunload` para reportar `sin_validar` cuando el estudiante abandona un ejercicio con errores sin haber ejecutado la prueba.

### Bloque D — Motor de Cuadernillos, Backend Go, PostgreSQL y Tutor IA
15. **Cuadernillo de Archivo Único, Huellas `SHA-256` e Introspección `AST`:**
    - `constructor.py` incrusta `ava_motor.py`, `pseudo_uis.py` y pistas comprimidos con `zlib + base64` en la celda oculta `ava-motor` (autoejecutada mediante sonda `user_expressions` desde `custom.js`).
    - `revisar()` valida respuestas de predicción comparando hashes **`SHA-256` truncados** con sal `(ejercicio, llave)` para dar feedback instantáneo sin exponer la respuesta en el código visible.
    - `sin_usar()` analiza el **AST (*Abstract Syntax Tree*)** real en memoria (`linecache` + rastreo recursivo de funciones auxiliares) para impedir constructos prohibidos (ej. usar `for` o comprensiones donde se exige vectorización NumPy o búsqueda binaria).
    - `pseudo_uis.py` interpreta pseudocódigo formato UIS sin lanzar tracebacks de Python, emitiendo **14 errores pedagógicos (`PS01`–`PS14`)**, diagramas SVG, trazador de memoria paso a paso y traducción 1:1 a Python.
16. **Tokens Propios `metricstoken` (HMAC-SHA256) e `IdentidadVerificada` ([metricstoken.go](file:///home/bryan/AVA/backend/internal/auth/metricstoken.go)):**
    - Token ligero `base64url(JSON claims) + "." + base64url(HMAC-SHA256)` verificado en tiempo constante (`hmac.Equal`, `subtle.ConstantTimeCompare`).
    - `IdentidadVerificada(c)` sobrescribe `student_id` y `course_id` con los claims firmados en el token, haciendo imposible que un alumno suplante a otro; `CursoAutorizado` impide que un profesor consulte o modifique otro curso.
17. **Modelo Relacional PostgreSQL (`v2`–`v7`) y Resolución por `JOIN`:**
    - Ingesta *append-only* en `exercise_attempts` + `attempt_errors` sin FK rígida contra el catálogo de ejercicios (nunca rechaza telemetría en vivo).
    - El cruce con `ejercicio_competencias` se resuelve por **`JOIN` al consultar**, permitiendo reetiquetar o cargar competencias retroactivamente (reclasificó 686 intentos reales al instante) y forzando máximo **2 competencias por ejercicio** mediante un `CONSTRAINT TRIGGER DEFERRABLE`.
18. **Fórmula Exacta de `NivelCompetencia` ([nivelCompetencia.go](file:///home/bryan/AVA/backend/internal/service/nivelCompetencia.go)):**
    - **Filtro de plantilla (`stub`):** Solo descarta un intento si **no aprobó** y el **100 % de sus errores son `NotImplementedError`** (corrigió un 89 % de falsos descartes por arrastre del buffer `localStorage`).
    - Si `Vistos < 3` (`MinimoEvidencia = 3`) → **`nil`** (*sin evidencia suficiente*, nunca equivale a `N1`).
    - $\text{cobertura} = \frac{\text{Resueltos}}{\text{Vistos}}$, $\quad \text{costo} = \frac{\text{Fallos}}{\max(\text{Resueltos}, 1)}$.
    - **N3:** $\text{cobertura} \ge 0.80 \;\land\; \text{costo} < 2.0 \;\land\; \text{Abandonos} < 3$.
    - **N2:** No cumple N3, pero $\text{cobertura} \ge 0.40$ (entrega al docente el motivo exacto: abandonos, costo alto o cobertura intermedia).
    - **N1:** $\text{cobertura} < 0.40$ (con $\ge 3$ vistos).
19. **Ingeniería del Tutor IA ([backend/pkg/tutor/](file:///home/bryan/AVA/backend/pkg/tutor/), [tutor_bridge.py](file:///home/bryan/AVA/notebook/tutor_bridge.py), [tutor_ia.js](file:///home/bryan/AVA/notebook/tutor_ia.js)):**
    - Barrera en `tutor_ia.js` que vacía el contexto si detecta celdas `test_`, `INICIO PRUEBAS OCULTAS` o `assert `.
    - Cuota de **5 preguntas por cuadernillo** en `tutor_bridge.py` (no descuenta si Gemini falla).
    - Bucle socrático de 5 pasos cuyo bloque final de estado se recorta antes de enviarlo al navegador y sirve de memoria en el turno siguiente.
    - Semáforo concurrente con canal Go (`chan *genai.Client`, cap 2) y **failover en 500 ms** de `gemini-3.5-flash` a `gemini-3.5-flash-lite`.

### Bloque E — Diseño Metodológico y Estadístico (`Fase 4` y `Anexo B` del Plan EISI)
20. **Diseño Cuasi-Experimental con Grupo de Control Concurrente (`Anexo B.1`–`B.2`):** Sin aleatorización individual (grupos asignados por sección/profesor, ~$15+15=30$ estudiantes en `41333` durante `2026-2`). La **Variable Independiente (VI)** es dicotómica y evalúa el **ecosistema AVA completo** (sin pretender aislar componentes individuales). Las **3 Variables Dependientes (VD)** son: desempeño académico final (0.0–5.0), desarrollo de microcompetencias y percepción estudiantil (Likert + preguntas abiertas con codificación temática).
21. **Triangulación Ponderada 50 % / 35 % / 15 % (`Anexo B.5`):** Puntaje consolidado por microcompetencia en el diseño de evaluación = **50 %** prueba pre/post (rúbrica 0–3 pts validada por jueces expertos) + **35 %** trazas normalizadas del AVA + **15 %** evidencias complementarias.
22. **Pruebas No Paramétricas (`Mann–Whitney`, `Wilcoxon`, `ANCOVA por rangos`):** Elegidas porque con $n \approx 15$ y variables de conteos/tasas no hay normalidad. **Mann–Whitney** compara grupo intervenido vs. control; **Wilcoxon** compara pre vs. post dentro del mismo grupo; **ANCOVA por rangos** controla diferencias iniciales si los grupos no parten parejos en el pre-test.
23. **Tamaños del Efecto ($r$ de Rosenthal, $\delta$ de Cliff, $d$ de Cohen) y Ganancia Normalizada de Hake ($g$):**
    - $r = Z/\sqrt{N}$ y $\delta$ de Cliff cuantifican la magnitud real del efecto en pruebas no paramétricas (interpretados con umbrales de Cohen).
    - **Ganancia de Hake:** $g = \frac{\text{post} - \text{pre}}{\text{máx} - \text{pre}}$, mide qué proporción de la brecha posible de aprendizaje cerró cada estudiante/grupo, absorbiendo diferencias en el nivel inicial.
24. **Las 5 Amenazas a la Validez (`Anexo B.4`) y Ley 1581 de 2012:** *Efecto novedad*, *sesgo docente* (guía común), *contaminación entre grupos* (acceso restringido por matrícula Moodle + consentimiento), *maduración natural* (controlada por el grupo concurrente) y *diferencias basales* (pre-test + Hake/ANCOVA). **Ley 1581/2012** rige el consentimiento informado y la custodia institucional de datos personales en PostgreSQL.

---

## 6. Ruta de Estudio Día a Día — Lista de Tareas (`- [ ]`)

Ve marcando `- [x]` cada tarea a medida que avances. Está organizada en **10 bloques diarios** para que llegues a la sustentación dominando cada término, cada archivo clave y cada cambio respecto al Plan Oficial EISI.

### Día 1 — El Plan Oficial EISI (`pg1435`), las Cifras DARA-UIS y el Marco Pedagógico
- [ ] Releer las páginas 1 a 10 y el **Anexo A** (pp. 25–28) de [EISI_2026-05-30_14-31-33_pg1435.pdf](file:///home/bryan/AVA/planandruta/EISI_2026-05-30_14-31-33_pg1435.pdf).
- [ ] Memorizar los datos exactos del problema (curso **`41333` de 2.º semestre**, 1.ª cohorte `2025-2` → `2026-1`, **5.113 registros DARA-UIS**: `22948` 7.8 % pérdida / media 3.90, `22951` 9.4 % pérdida / media 3.87, `22967` 1.9 % pérdida / media 4.23, $\sigma \approx 0.9$ rozando 3.0).
- [ ] Repasar los antecedentes UIS (`Estadística II` `[26]` y los 3 de gamificación en Ing. Química `[25], [31], [32]`) y explicar en voz alta cuál es el vacío exacto que llena AVA en Colombia.
- [ ] Dominar los términos: **Pensamiento Computacional (Wing)**, **ABP y el matiz $p = 0.056$ de Serevičienė (2024)**, **Programación *Literate* (Knuth)** y **Andamiaje Socrático (Denny, 2024)**.
- [ ] **Autoevaluación oral Día 1:** *Si la pérdida histórica en Fundamentos de Programación UIS es de solo 7.8 %, ¿por qué se justifica construir este AVA para el curso 41333 de Ingeniería en IA?*

### Día 2 — Trazabilidad `OE1`–`OE3`, Requerimientos (SRS) y Selección Tecnológica (`A3.2`)
- [ ] Releer las páginas 15 a 21 de [EISI_2026-05-30_14-31-33_pg1435.pdf](file:///home/bryan/AVA/planandruta/EISI_2026-05-30_14-31-33_pg1435.pdf) (`Tabla 2`, `OE1`–`OE4`, las 18 actividades `A1.1`–`A4.5` y los 4 hitos).
- [ ] Verificar que en tu documento final escrito (libro de grado) estén claramente presentados los resultados de **OE1** (caracterización de Moodle-UIS y brechas) y **OE2** (requerimientos RF, RNF, complementarios y criterios de aceptación).
- [ ] Estudiar la tabla de la **Sección 4 de esta ruta (`Actividad A3.2`)** para saber justificar por qué seleccionaron: `JupyterHub + DockerSpawner + nbclassic`, `nbgrader + nbexchange`, `Go 1.25`, `PostgreSQL 16`, `Google Gemini` y paneles Tornado.
- [ ] Leer [docs/ARCHITECTURE.md](file:///home/bryan/AVA/docs/ARCHITECTURE.md) y [docker-compose.yml](file:///home/bryan/AVA/docker-compose.yml).
- [ ] **Autoevaluación oral Día 2:** *Explica cómo se conectan OE1 → OE2 → OE3 en tu trabajo y justifica en 90 segundos la elección tecnológica de cada uno de los 5 contenedores de `docker-compose.yml`.*

### Día 3 — Redes, Seguridad de Contenedores, Caddy y Despliegue (Nube vs. Tailscale Funnel)
- [ ] Revisar [Caddyfile](file:///home/bryan/AVA/Caddyfile), [servidor/Caddyfile.tunel](file:///home/bryan/AVA/servidor/Caddyfile.tunel), [servidor/instalar.sh](file:///home/bryan/AVA/servidor/instalar.sh), [servidor/GUIA_PROFESOR.md](file:///home/bryan/AVA/servidor/GUIA_PROFESOR.md) y [notebook/Dockerfile.docente](file:///home/bryan/AVA/notebook/Dockerfile.docente).
- [ ] Comprender los términos: **Reverse Proxy**, **ACME / Let's Encrypt**, **Tailscale Funnel**, **`X-Forwarded-Proto: https`**, aislamiento de red **`backend_db_net` (`internal: true`)**, conflicto **Docker `ports` (`iptables`) vs. `ufw`**, y por qué existen **dos imágenes Docker distintas** (alumno vs. docente).
- [ ] Memorizar la defensa del **Punto Distinto #3** (por qué un stack Docker portátil con modo público y modo túnel Tailscale supera depender exclusivamente del servidor central de 250 GB de la DSI).
- [ ] **Autoevaluación oral Día 3:** *¿Cómo impide tu arquitectura que un estudiante desde una celda Python haga una conexión directa a PostgreSQL o lea las soluciones de `/opt/plantillas`?*

### Día 4 — Integración Moodle-UIS, LTI 1.1 vs. LTI 1.3 y Flujo de Notas
- [ ] Estudiar a fondo **LTI 1.1 (OAuth 1.0a HMAC-SHA1 + Basic Outcomes)** frente a **LTI 1.3 Advantage (OIDC + JWT RS256 + JWKS + AGS)**.
- [ ] Leer [hub_config/jupyterhub_config.py](file:///home/bryan/AVA/hub_config/jupyterhub_config.py) revisando: `LTIRoleAuthenticator`, destrucción de contenedor ante cambio de rol, `SpawnerAva`, `auth_state` cifrado, volúmenes `ava-trabajo-{user}`, `idle-culler`, cookies `SameSite=None; Secure` y `CSP frame-ancestors`.
- [ ] Memorizar los argumentos de los **Puntos Distintos #1 y #2** (por qué se usó LTI 1.1 en `lms.uis.edu.co` y por qué las notas suben automáticamente al panel del AVA pero no se disparan aún a Moodle mientras exista un solo enlace LTI en el curso).
- [ ] **Autoevaluación oral Día 4:** *«En la actividad A3.3 del plan EISI dice integración LTI 1.3 y retorno automático al gradebook institucional. ¿Qué implementaron exactamente y por qué?»*

### Día 5 — `nbgrader`, `nbexchange` HTTP y Extensiones Tornado
- [ ] Dominar el flujo completo de `nbgrader` (`source → Generate → release → Release → Fetch → Submit → Collect → Autograde → Release Feedback`) y el papel de `gradebook.db`.
- [ ] Leer [NBEXCHANGE.md](file:///home/bryan/AVA/NBEXCHANGE.md), [nbexchange/nbexchange_config.py](file:///home/bryan/AVA/nbexchange/nbexchange_config.py) (`UsuarioAva`) y [notebook/nbexchange_cliente/ORIGEN.md](file:///home/bryan/AVA/notebook/nbexchange_cliente/ORIGEN.md) (unificación del `user_id` numérico de LTI y bug corregido de entregas fuera de plazo en `collect.py`).
- [ ] Revisar [publicar_cuadernillo.py](file:///home/bryan/AVA/notebook/publicar_cuadernillo.py), [entregar_cuadernillo.py](file:///home/bryan/AVA/notebook/entregar_cuadernillo.py) (versionado `_v2.ipynb` sin sobrescribir trabajo del estudiante), [parchar_formgrader.py](file:///home/bryan/AVA/notebook/parchar_formgrader.py) y [admin_bridge.py](file:///home/bryan/AVA/notebook/admin_bridge.py) (subida automática de notas tras *Autograde*).
- [ ] Comprender cómo funcionan los **Handlers de Tornado** (`@web.authenticated`, `_xsrf`, `AsyncHTTPClient`).
- [ ] **Autoevaluación oral Día 5:** *¿Cómo resolvieron el intercambio de tareas de `nbgrader` si cada estudiante y el profesor corren en contenedores Docker aislados sin carpeta compartida?*

### Día 6 — Los 12 Cuadernillos, `ava_motor.py` e Intérprete `pseudo_uis.py`
- [ ] Repasar el temario de las **12 semanas construidas** (`semana_01` a `semana_12`, 44 ejercicios calificables vivos) y tener claro qué temas restan en las semanas 13–16 (**Punto Distinto #7**).
- [ ] Revisar el pipeline de calidad de autoría: [constructor.py](file:///home/bryan/AVA/notebook/cuadernillos/constructor.py), [build.py](file:///home/bryan/AVA/notebook/cuadernillos/build.py), [verificar.py](file:///home/bryan/AVA/notebook/cuadernillos/verificar.py) y [estimar_tiempo.py](file:///home/bryan/AVA/notebook/cuadernillos/estimar_tiempo.py) (recorte a ~35 min tras reunión docente de septiembre, documentado en [cuadernillos_semanas_7_a_16.md](file:///home/bryan/AVA/docs/cuadernillos_semanas_7_a_16.md)).
- [ ] Estudiar en [ava_motor.py](file:///home/bryan/AVA/notebook/cuadernillos/motor/ava_motor.py) y [pseudo_uis.py](file:///home/bryan/AVA/notebook/cuadernillos/motor/pseudo_uis.py):
  - Celda oculta autocontenida `ava-motor` (`zlib + base64`) y separación entre capa lúdica (XP/quices sin nota ni telemetría) y evaluación (`nbgrader`).
  - Verificación inmediata sin filtrar respuestas con **huellas `SHA-256` (`revisar()`)**.
  - Validación de restricciones algorítmicas con **AST (`sin_usar()`)** leyendo `linecache`.
  - Intérprete **`pseudo_uis.py`** con 14 errores formativos (`PS01`–`PS14`), trazador paso a paso, diagramas SVG y cola `ps.entradas` para `input()`.
- [ ] **Autoevaluación oral Día 6:** *Explica cómo `pseudo_uis.py`, `revisar()` con SHA-256 y `sin_usar()` con AST atacan directamente el problema de abstracción algorítmica detectado en los datos de DARA-UIS.*

### Día 7 — Telemetría Frontend (`custom.js`), Backend Go y Tokens HMAC
- [ ] Trazar de principio a fin un evento de intento y uno de valoración: [notebook/custom.js](file:///home/bryan/AVA/notebook/custom.js) → [notebook/metrics_bridge.py](file:///home/bryan/AVA/notebook/metrics_bridge.py) → [backend/internal/server/router/route.go](file:///home/bryan/AVA/backend/internal/server/router/route.go) → PostgreSQL.
- [ ] Entender cómo `custom.js` acumula errores en `localStorage`, cuándo emite `passed`/`failed`, cómo reencola ante fallos de red y cómo captura abandonos reales (`sin_validar`) con **`navigator.sendBeacon`** al cerrar la pestaña.
- [ ] Revisar [metricstoken.go](file:///home/bryan/AVA/backend/internal/auth/metricstoken.go), [metricsauth.go](file:///home/bryan/AVA/backend/internal/middleware/metricsauth.go) y [tokenmaestro.go](file:///home/bryan/AVA/backend/internal/middleware/tokenmaestro.go): firma **HMAC-SHA256**, comparación en tiempo constante, `IdentidadVerificada(c)` contra suplantación entre alumnos y `CursoAutorizado` entre docentes.
- [ ] **Autoevaluación oral Día 7:** *¿Cuál es la diferencia técnica y pedagógica entre un intento `failed` y un intento `sin_validar`, y cómo logran capturar `sin_validar` si el estudiante simplemente cierra la pestaña del navegador?*

### Día 8 — Microcompetencias PEP, PostgreSQL (`v2`–`v7`), Algoritmo N1/N2/N3 y Paneles
- [ ] Leer completo [docs/modelo_microcompetencias.md](file:///home/bryan/AVA/docs/modelo_microcompetencias.md) y revisar [database/schema_v2.sql](file:///home/bryan/AVA/database/schema_v2.sql), `migracion_v5.sql`, `migracion_v6.sql`, `migracion_v7.sql` y [nivelCompetencia.go](file:///home/bryan/AVA/backend/internal/service/nivelCompetencia.go).
- [ ] Dominar los **Puntos Distintos #4 y #5**:
  - Por qué de las **4 microcompetencias del Plan EISI** (`mCC87`, `mCP17`, `mCC103`, `mCP88`) se miden automáticamente **3** y se excluyó **`mCP88` (`I7`)** en `migracion_v7.sql`.
  - Cómo se rediseñaron ejercicios de **prosa organizacional con ruido numérico** en las semanas 11 y 12 para medir legítimamente **`mCC103` (`I4`)**.
  - Fórmula exacta de **N1 / N2 / N3** (`MinimoEvidencia = 3` → `nil ≠ N1`, `cobertura` `0.40`/`0.80`, `costo < 2.0`, `abandonos < 3`), regla del `stub` `NotImplementedError`, resolución retroactiva por `JOIN`, tope de 2 competencias por trigger y tabla `corte_competencia` frente al 35 % de trazas del Anexo B.5.
- [ ] Revisar las vistas de [panel_bridge.py](file:///home/bryan/AVA/notebook/panel_bridge.py) (`/panel`) y [panel_docente_bridge.py](file:///home/bryan/AVA/notebook/panel_docente_bridge.py) (`/panel-docente`, cruce de 4 fuentes en vivo).
- [ ] **Autoevaluación oral Día 8:** *Explica paso a paso la fórmula de `NivelCompetencia` y por qué tener `Vistos = 2` devuelve `nil` en lugar de `N1`, mientras resolver `13 de 13` con `68 fallos` devuelve `N2` en lugar de `N1` o `N3`.*

### Día 9 — Tutor IA Socrático, Pruebas `A3.5`, Piloto Real y Estadística (`Anexo B`)
- [ ] Revisar [TUTOR_IA.md](file:///home/bryan/AVA/TUTOR_IA.md), [PENDIENTE_TUTOR_IA.md](file:///home/bryan/AVA/PENDIENTE_TUTOR_IA.md), [notebook/tutor_ia.js](file:///home/bryan/AVA/notebook/tutor_ia.js), [notebook/tutor_bridge.py](file:///home/bryan/AVA/notebook/tutor_bridge.py) y [backend/pkg/tutor/](file:///home/bryan/AVA/backend/pkg/tutor/) (`clientInit.go`, `connectionGeminiApi.go`, `prompt.go`).
- [ ] Dominar: filtro anti-fuga de `assert`, cuota de 5 preguntas por cuadernillo, prompt socrático de 5 pasos con bloque de estado recortado, pool Go de 2 claves, failover `gemini-3.5-flash` → `gemini-3.5-flash-lite` y el **Punto Distinto #6** (persistencia SQL pendiente).
- [ ] Repasar las cifras exactas de validación (`A3.5` y piloto): [validacion_fase7.md](file:///home/bryan/AVA/docs/validacion_fase7.md) (`71/71`, `15/15`, `13/13`), [ENSAYO_REAL_2026-08-23.md](file:///home/bryan/AVA/ENSAYO_REAL_2026-08-23.md) y curso real `36074` (**18 estudiantes, 124 ingresos LTI, 696 intentos**).
- [ ] Estudiar completo el **Anexo B** del Plan EISI (pp. 28–32): **VI ecosistema completo**, **3 VD**, **triangulación 50 % / 35 % / 15 %**, **Mann–Whitney**, **Wilcoxon**, **ANCOVA por rangos**, **$r$ de Rosenthal**, **$\delta$ de Cliff**, **ganancia normalizada de Hake ($g$)** y las **5 amenazas a la validez**.
- [ ] **Autoevaluación oral Día 9:** *¿Qué mide la ganancia normalizada de Hake $g = (\text{post}-\text{pre})/(\text{máx}-\text{pre})$ y por qué el Plan EISI eligió pruebas no paramétricas (Mann–Whitney y Wilcoxon) en lugar de una prueba t?*

### Día 10 — Simulacro General Cronometrado y Defensa ante Preguntas Críticas
- [ ] Realizar un simulacro completo de exposición (**15–20 min**) alineado exactamente con los **4 Objetivos Específicos del Plan EISI**:
  1. Problema en `41333` con cifras oficiales **DARA-UIS** y vacío frente a antecedentes UIS.
  2. **OE1 y OE2:** análisis de Moodle-UIS, brechas y requerimientos RF / RNF / complementarios.
  3. **OE3:** arquitectura C4 implementada, justificación tecnológica (`A3.2`), cuadernillos ABP (`ava_motor` + `pseudo_uis` + `nbgrader`/`nbexchange`), Tutor IA Socrático y modelo N1/N2/N3 en `/panel-docente`.
  4. **OE4:** validación automatizada (`A3.5`), ensayo real en Moodle-UIS, resultados y hallazgos empíricos del piloto con estudiantes reales (`curso 36074`), limitaciones honestas y hoja de ruta de institucionalización.
- [ ] Responder en voz alta (< 90 s cada una) estas **7 preguntas de fuego de jurado**:
  - [ ] **1.** *«En su Plan EISI comprometieron 4 microcompetencias (`mCC87`, `mCP17`, `mCC103`, `mCP88`), pero el panel solo calcula nivel en 3. ¿Qué pasó con `mCP88`?»*
  - [ ] **2.** *«La actividad A3.3 habla de LTI 1.3 y el marco teórico menciona retorno de notas por AGS. ¿Por qué usaron LTI 1.1 y cómo regresan hoy las calificaciones?»*
  - [ ] **3.** *«El Anexo B.5 plantea ponderar 50 % pre/post, 35 % trazas (incluyendo tiempo) y 15 % complementarias (incluyendo uso de IA). ¿Cómo se relaciona eso con el algoritmo N1/N2/N3 que programaron en Go?»*
  - [ ] **4.** *«¿Cómo garantizan que el Tutor IA no le resuelva la tarea al estudiante ni filtre los casos de prueba ocultos?»*
  - [ ] **5.** *«¿Qué seguridad tiene el sistema para que un estudiante no lea las soluciones del contenedor ni falsifique telemetría de otro compañero?»*
  - [ ] **6.** *«¿Hasta qué punto se ejecutó la evaluación cuasi-experimental del OE4 y qué evidencia empírica real dejó el despliegue en el curso?»*
  - [ ] **7.** *«¿Qué tres acciones concretas faltan para institucionalizar el AVA al 100 % en la próxima cohorte del curso 41333?»* *(1: cuadernillos semanas 13–16; 2: tabla `tutor_consultas` y cuota del tutor en Go; 3: crear 1 enlace LTI por cuadernillo en Moodle para activar `replaceResult` de Basic Outcomes y ejecutar la medición pre/post con grupo control usando `corte_competencia`).*
