# Melete Skill

[English](README.md) | [简体中文](README.zh-CN.md) | Español

Revisa cómo trabajáis tú y la IA.

Melete es una habilidad para agentes que ayuda a reflexionar sobre tus conversaciones con la IA. Pídele una revisión y podrá presentar observaciones con sus fuentes, posibles interpretaciones, una pregunta y, si has expresado un objetivo, pequeños experimentos para revisar más adelante. La conducta de la propia IA también forma parte de la revisión. Melete no asigna puntuaciones ni decide por ti qué es un buen uso.

## Qué puede hacer

- Revisar un año natural, los últimos 7, 30 o 90 días, los últimos 12 meses, todo el historial disponible o un periodo elegido. La cobertura depende del agente y de lo que pueda consultar.
- Mostrar varias observaciones con sus fuentes y al menos dos posibles lecturas; revisar tanto las respuestas de la IA como tus decisiones.
- Plantear una pregunta y, si has indicado una intención, uno o dos pequeños experimentos para una revisión posterior.
- Ofrecer una carta privada basada en tus propias palabras. Puede incluir hipótesis de la IA sobre emociones o salud; pueden ser erróneas y no constituyen un diagnóstico médico. La carta permanece cerrada por defecto y nunca se incluye al compartir.
- Crear, a petición tuya, una imagen o un HTML para compartir, guardado en tu dispositivo.

## Instalación y uso

Copia el contenido del repositorio en la carpeta de habilidades de tu herramienta, por ejemplo `~/.claude/skills/melete/` para Claude Code o `~/.codex/skills/melete/` para Codex. Otras herramientas compatibles con `SKILL.md` pueden usar su propia carpeta; la compatibilidad con WorkBuddy aún no se ha verificado. Después pregunta, por ejemplo: «Revisa cómo he trabajado con IA este año».

En un chat web sin instalador de habilidades, sube `references/lens/export/lens-for-chat.md` y pide una revisión basada en ese archivo. La revisión se limita a las conversaciones y recuerdos a los que la IA realmente puede acceder y debe indicarlo.

La revisión no necesita dependencias de software. Para generar una imagen larga se necesita Node.js 22 o posterior y Chrome, Edge o Chromium instalado; si no, se puede usar HTML.

## Principios y privacidad

Melete hace visible tu forma de trabajar y deja el juicio en tus manos. Las observaciones deben remitir a conversaciones y ofrecer más de una lectura cuando sea posible. La IA también se revisa. El proyecto no opera servidores ni recopila datos; el tratamiento de las conversaciones depende de la herramienta y el modelo que elijas. La carta privada nunca se incluye en lo compartido. Puedes pedir que se borren los archivos generados y Melete no sirve para consultar datos de otras personas.

El marco, la perspectiva social, la carta privada, las posibles prácticas de referencia, las cifras al compartir, las cuentas, la sincronización y las licencias futuras siguen abiertos a revisión. Las versiones publicadas conservan sus licencias. Se agradecen críticas y contribuciones; futuros rediseños pueden cambiar el comportamiento existente.

## Comparativa de versiones de Melete

Las cuatro versiones comparten el mismo marco de cuatro espejos (cómo usas la IA, cómo se comportó la IA, interacción social y observación personal privada) y las mismas garantías: prioridad local, sin puntuaciones ni clasificaciones, sin servidor propio y sin incluir tu observación personal en las exportaciones. Se diferencian sobre todo en **dónde se instalan, qué historiales leen y lo completa que es su interfaz**:

| Versión | Cómo se usa | Qué historiales lee | Interfaz y puntos clave | Ideal para |
|---|---|---|---|---|
| [Melete Skill](https://github.com/yancanny/melete-skill) | Añádelo a cualquier herramienta de IA compatible con Skills (o sube la guía al chat web) y pide una revisión | Historiales de varias herramientas (DSH, Claude Code, Codex, WorkBuddy), archivos exportados o la conversación actual | Sin interfaz aparte: redacta la revisión en el propio chat, con scripts locales opcionales para generar imagen larga o HTML | Quienes usan varias herramientas de IA o quieren probar Melete directamente en el chat |
| [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) | Actívalo en Complementos de DSH y abre la revisión en la barra lateral | Solo el historial local de DSH | **Referencia completa**: 8 estilos de civilizaciones antiguas, muro de Voces, biblioteca de métodos, 8 idiomas, postales editables y **estadísticas sobre las herramientas y complementos que usaste** | Quienes usan DSH a diario y quieren la experiencia visual más completa junto al resumen de herramientas |
| [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) | Escribe `/melete` en Antigravity (o usa el asistente local opcional para fijar un botón en la barra lateral) | Solo el historial local de Antigravity | La misma interfaz completa y los 8 estilos que DSH; **usa por defecto un modelo local sin conexión**, y solo envía resúmenes anonimizados a la nube (sin acceso a archivos) si lo activas expresamente | Quienes usan Antigravity y quieren la interfaz completa manteniendo el control entre modo sin conexión y nube |
| [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) | Instálalo en Magpie y abre **Melete Debrief** en la barra lateral | DSH y Codex (**permite elegir ambos en una revisión conjunta**) | Diseño ligero en una sola columna para barras estrechas (sin temas antiguos, Voces ni biblioteca de métodos; chino simplificado e inglés); **cada IA lee solo su propio historial por separado** y al unirlos se vuelve a comprobar de dónde salió cada cita | Quienes usan DSH y Codex a la vez y prefieren una revisión conjunta limpia y directa |

## Estructura y licencia

`SKILL.md` es la entrada; `references/` contiene los principios, el mapa y las pautas del informe; `scripts/` incluye herramientas locales opcionales y `assets/share.html` la plantilla para compartir.

Código y recursos: Apache-2.0. El mapa y la especificación escrita: CC BY 4.0. El nombre Melete está reservado por su autora o autor; la atribución y los límites sobre la consulta de datos ajenos se describen en [NOTICE](NOTICE).
