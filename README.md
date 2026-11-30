# Encuesta de la clase · Laboratorio 1

Interfaz de la Encuesta con React y Vite: registro, preguntas y administración. Componentes con props y `children`, etiquetas semánticas y ARIA. Todavía sin estado: los formularios se ven pero no guardan nada.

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

## Estructura

```
src/
├── main.jsx
├── App.jsx                 ← compone las tres pantallas, cada una en un Panel
├── index.css
├── data/
│   └── questions.js        ← las 3 preguntas de prueba
└── components/
    ├── Header.jsx
    ├── Footer.jsx
    ├── Panel.jsx           ← section + h2 + children
    ├── RegisterForm.jsx
    ├── QuestionCard.jsx    ← fieldset + legend + progreso + children
    ├── ChoiceOption.jsx
    ├── TextAnswer.jsx
    └── AdminQuestionForm.jsx
```

## Componentes

| Componente | Recibe | Qué muestra |
|---|---|---|
| Header · Footer | — | Título de la app y pie |
| Panel | `id`, `title`, `children` | Una `<section>` con su `<h2>` |
| RegisterForm | — | Nombre, correo y carrera con `label` + `htmlFor` |
| QuestionCard | `question`, `number`, `total`, `children` | `<fieldset>` con `<legend>` y «Pregunta 1 de 3» |
| ChoiceOption | `questionId`, `option` | Un radio con su texto |
| TextAnswer | `questionId` | Un `<textarea>` con nombre accesible |
| AdminQuestionForm | — | Texto, tipo, opciones, obligatoria y «Agregar pregunta» |

## Declaración de uso de IA

Usé **Claude** para ordenar los pasos del laboratorio y resolver los errores de la consola (el 404 del favicon y los avisos de extensiones del navegador).

Lo que hice yo: creé el proyecto con Vite, escribí y guardé cada componente en su archivo, probé cada pantalla en el navegador, revisé en DevTools → Accessibility el Name de cada campo y de cada pregunta, y subí el proyecto a GitHub con un commit por avance.