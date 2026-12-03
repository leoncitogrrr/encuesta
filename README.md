# Encuesta de la clase · Laboratorios 1 y 2

Interfaz de la Encuesta con React y Vite: registro, preguntas y administración. Componentes con props y `children`, etiquetas semánticas y ARIA (Laboratorio 1), y eventos con estado en su dueño (Laboratorio 2).

**Autor:** Michael Tonato León · Programación Integrativa de Componentes Web · ESPE

## Cómo ejecutarlo

Requiere Node 22 LTS.

```bash
git clone https://github.com/leoncitogrrr/encuesta.git
cd encuesta
npm install
npm run dev
```

Abrir http://localhost:5173/

Comprobaciones: `npm run lint` y `npm run build`.

## Estructura

```
src/
├── main.jsx
├── App.jsx                 ← answers con useState; compone las tres pantallas
├── index.css
├── data/
│   └── questions.js        ← las 3 preguntas de prueba
└── components/
    ├── Header.jsx          ← recibe answered y total
    ├── Footer.jsx
    ├── Panel.jsx           ← title, children y useId
    ├── RegisterForm.jsx
    ├── QuestionCard.jsx    ← fieldset + legend + progreso + children
    ├── ChoiceOption.jsx    ← recibe checked y onAnswer
    ├── TextAnswer.jsx      ← recibe value y onAnswer
    └── AdminQuestionForm.jsx
```

## Componentes

| Componente | Recibe | Qué muestra |
|---|---|---|
| Header | `answered`, `total` | Título y «Respondiste N de 3 preguntas» con `aria-live="polite"` |
| Footer | — | Pie de página |
| Panel | `title`, `children` | Una `<section>` con su `<h2>`; el id lo genera `useId` |
| RegisterForm | — | Nombre, correo y carrera con `label` + `htmlFor` |
| QuestionCard | `question`, `number`, `total`, `children` | `<fieldset>` con `<legend>` y «Pregunta 1 de 3» |
| ChoiceOption | `questionId`, `option`, `checked`, `onAnswer` | Un radio con su texto |
| TextAnswer | `questionId`, `value`, `onAnswer` | Un `<textarea>` con nombre accesible |
| AdminQuestionForm | — | Texto, tipo, opciones, obligatoria y «Agregar pregunta» |

## Laboratorio 2 · Eventos y estado

- **03-08:** cada `ChoiceOption` y `TextAnswer` avisa con `onChange`; «Borrar mis respuestas» es un `<button type="button">` con `onClick`.
- **03-09:** las respuestas se guardan con `useState`. El `Header` muestra el progreso en un párrafo con `aria-live="polite"`. El botón está deshabilitado si no hay respuestas.
- **03-10:** `answers` vive en `App` como un objeto `{ idDePregunta: valor }`. Baja como `checked` y `value`, y sube con `onAnswer(questionId, value)`. Se reemplaza con spread: `setAnswers((prev) => ({ ...prev, [questionId]: value }))`.
- **03-11:** `Panel` recibe solo `title` y `children`, y genera su id con `useId`. Se usa tres veces.
- **03-12 y 03-13:** en Elements, al responder solo cambian el número del contador y el `disabled` del botón. En React DevTools, `App` guarda `answers` en su State; cada `ChoiceOption` está dentro de `QuestionCard`, pero la crea `App` (*rendered by App*).

El progreso es un dato derivado: se calcula de `answers` en cada render y no se guarda en otro `useState`.

## Declaración de uso de IA

Usé **Claude** para resolver los errores de la consola (el 404 del favicon y los avisos de extensiones del navegador).