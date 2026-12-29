# Melete Skill

**Melete 2026.12.30 · Mneme Pro · 0.11.17**

[简体中文](README.zh-CN.md) · [English](README.md) · Español · [日本語](README.ja.md) · [한국어](README.ko.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

Revisa cómo trabajas con la IA. Haz la revisión en el chat. Con tu permiso, puede incluir historiales locales de otras herramientas compatibles.

El informe HTML sin conexión y la biblioteca de métodos están disponibles en nueve idiomas.

El informe HTML sin conexión puede incluir el Espacio de memoria, una carta de la IA y las cartelas del autorretrato, junto con las revisiones de colaboración y libre. Cada serie de imágenes para compartir tiene un máximo de nueve páginas.

**En el chat de tu agente de IA, escribe**

```text
Ayúdame a revisar mi colaboración con la IA con melete-skill de GitHub.
```

**Elige tu Melete**

[Melete Skill](https://github.com/yancanny/melete-skill) · [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) · [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) · [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) · [Melete Desktop](https://github.com/yancanny/chatgpt-plugin-melete)

Todas las versiones comparten un marco de cuatro espejos: cómo usas la IA, cómo actuó, la interacción social y la autoobservación.

### Ejemplo ficticio

![Ejemplo ficticio · Melete](https://raw.githubusercontent.com/yancanny/melete-skill/main/docs/demo/es.png)

- **Quería cancelar una reunión y acabé ensayando cinco conversaciones.**
- **Dejé una prueba A/B toda la noche. Ambos grupos tenían la misma configuración.**
- **Convierte tu método en una Skill** · **Pídele a la IA que te ponga a prueba**

## Qué puede hacer

- Revisar un año natural, los últimos 7, 30 o 90 días, los últimos 12 meses, todo el historial disponible o un periodo elegido. La cobertura depende del agente y de lo que pueda consultar.
- Mostrar varias observaciones con sus fuentes y al menos dos posibles lecturas; revisar tanto las respuestas de la IA como tus decisiones.
- Plantear una pregunta y, si has indicado una intención, un siguiente paso «Prueba esto» para retomar después.
- Ofrecer una carta privada basada en tus propias palabras. Puede incluir hipótesis de la IA sobre emociones o salud; pueden ser erróneas y no constituyen un diagnóstico médico. La carta queda dentro de un sobre por defecto; tú decides si una exportación para compartir la incluye. El sobre es una postura de lectura, no cifrado.
- Recibir la revisión escrita junto con PNG locales si el entorno lo permite, y luego elegir si quieres una versión detallada en HTML interactivo.

## Instalación y uso

Copia el contenido del repositorio en la carpeta de habilidades de tu herramienta, por ejemplo `~/.claude/skills/melete/` para Claude Code o `~/.codex/skills/melete/` para Codex. Otras herramientas compatibles con `SKILL.md` pueden usar su propia carpeta; la compatibilidad con WorkBuddy aún no se ha verificado. Después pregunta, por ejemplo: «Revisa cómo he trabajado con IA este año».

En un chat web sin instalador de habilidades, sube `references/lens/export/lens-for-chat.md` y pide una revisión basada en ese archivo. La revisión se limita a las conversaciones y recuerdos a los que la IA realmente puede acceder y debe indicarlo.

La revisión no necesita dependencias de software. Para generar una imagen larga se necesita Node.js 22 o posterior y Chrome, Edge o Chromium instalado; si no, se puede usar HTML.

En las herramientas que admiten comandos, usa `node scripts/melete-digest.mjs --detect` para consultar los historiales locales disponibles. El resumen usa por defecto el historial de la herramienta actual. Usa `--source` para elegir otra fuente y `--hide-projects` para ocultar los nombres de proyectos reconocidos.

## Datos y tratamiento por el modelo

En las herramientas con acceso a archivos, las revisiones se guardan en `~/.melete/skill/reviews/`. El tratamiento de las conversaciones depende de la herramienta y el modelo que uses. La carta privada queda fuera de las exportaciones.

## Comparativa de versiones de Melete

Todas las versiones comparten el mismo marco de cuatro espejos (cómo usas la IA, cómo se comportó la IA, interacción social y observación personal privada), y la observación personal queda fuera de las exportaciones por defecto. Se diferencian sobre todo en **dónde se instalan, qué historiales leen y lo completa que es su interfaz**:

| Versión | Cómo se usa | Qué historiales lee | Interfaz y puntos clave | Ideal para |
|---|---|---|---|---|
| [Melete Skill](https://github.com/yancanny/melete-skill) | Añádelo a cualquier herramienta de IA compatible con Skills (o sube la guía al chat web) y pide una revisión | Historiales de varias herramientas (DSH, Claude Code, Codex, WorkBuddy), archivos exportados o la conversación actual | Sin interfaz aparte: entrega la revisión en el chat con PNG locales cuando es posible y después ofrece HTML interactivo | Quienes usan varias herramientas de IA o quieren probar Melete directamente en el chat |
| [Melete for DSH](https://github.com/yancanny/dsh-plugin-melete) | Actívalo en Complementos de DSH y abre la revisión en la barra lateral | Solo el historial local de DSH | **Referencia completa**: 8 estilos de civilizaciones antiguas, muro de Voces, biblioteca de métodos, 9 idiomas, postales editables y **estadísticas sobre las herramientas y complementos que usaste** | Quienes usan DSH a diario y quieren la experiencia visual más completa junto al resumen de herramientas |
| [Melete for Antigravity](https://github.com/yancanny/agy-plugin-melete) | Escribe `/melete` en Antigravity (o usa el asistente local opcional para fijar un botón en la barra lateral) | Solo el historial local de Antigravity | La misma interfaz completa y los 8 estilos que DSH; **usa por defecto un modelo local sin conexión**, y solo envía resúmenes anonimizados a la nube (sin acceso a archivos) si lo activas expresamente | Quienes usan Antigravity y quieren la interfaz completa manteniendo el control entre modo sin conexión y nube |
| [Melete Vista previa de escritorio](https://github.com/yancanny/chatgpt-plugin-melete) | Instala en Codex y pide abrir Melete | Solo el material elegido de esta conversación | Usa el modelo actual y exporta solo los tres primeros ámbitos. Falta verificar los paneles de Work y Codex | Revisar una conversación concreta |
| [Melete for Magpie](https://github.com/yancanny/magpie-plugin-melete) | Instálalo en Magpie y abre **Melete Debrief** en la barra lateral | DSH y Codex (**permite elegir ambos en una revisión conjunta**) | La misma interfaz compartida de 8 civilizaciones y 9 idiomas, además de la biblioteca de métodos; **cada IA lee solo su propio historial por separado** y al unirlos se vuelve a comprobar de dónde salió cada cita | Quienes usan DSH y Codex a la vez y prefieren una revisión conjunta limpia y directa |

## Estructura y licencia

`SKILL.md` es la entrada; `references/` contiene el mapa y las pautas del informe; `scripts/` incluye herramientas locales opcionales y `assets/share.html` la plantilla para compartir.

Código y recursos: desde v0.6.0 la licencia cambió de Apache-2.0 a **MITNC-1.1** (licencia personalizada de código fuente disponible, `LicenseRef-MITNC-1.1`, ver [LICENSE](LICENSE); las versiones y copias anteriores bajo Apache-2.0 conservan su autorización original). El mapa y la especificación escrita siguen bajo CC BY 4.0. El nombre Melete está reservado por su autora o autor; la atribución y los límites sobre la consulta de datos ajenos se describen en [NOTICE](NOTICE).
