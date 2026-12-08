# Library

# EN
# Odin Library

A clean, responsive personal library management web application built with vanilla HTML, CSS, and JavaScript as part of [The Odin Project](https://theodinproject.com) curriculum.

## Features

- **Add Books via Native Modal:** Uses the semantic HTML `<dialog>` element with form validation to capture book title, author, page count, and reading status.
- **Dynamic Card Rendering:** Displays each book in a responsive CSS Grid layout with color-coded left borders indicating whether a book has been read or is still pending.
- **Interactive Status Toggle:** Switch any book between **Read** and **Not Read** states with instant visual feedback powered by JavaScript prototype methods.
- **Book Removal:** Delete individual books cleanly using unique identifiers generated via `crypto.randomUUID()`.
- **Empty State View:** Displays a friendly visual prompt whenever the library shelf has no books.
- **XSS-Safe DOM Updates:** Populates user-submitted text safely via `.textContent` instead of raw HTML interpolation.

## Built With

- **HTML5:** Semantic structure, accessible form labels, and native `<dialog>` modal.
- **CSS3:** CSS Grid (`auto-fill` / `minmax`), Flexbox, `:has()` relational pseudo-class styling, and backdrop blur effects.
- **JavaScript (ES6+):** Object constructors, prototypal inheritance (`Book.prototype.toggleRead`), array methods (`forEach`, `findIndex`, `splice`), and DOM manipulation.

## Project Structure

```text
├── css/
│   └── style.css       # Layout, card themes, empty state, and modal styles
├── js/
│   └── library.js      # Book constructor, state array, and DOM rendering logic
└── index.html          # Semantic markup, SVG favicon, and modal form
```

## Getting Started

To run the project locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/alvarogarcia1994/library
   ```
2. Navigate to the project folder and open `index.html` in your browser (or use a local development server such as VS Code Live Server).

## Acknowledgments

- Project specification and learning resources provided by [The Odin Project - JavaScript Course](https://theodinproject.com).

# ES
# Odin Library (Español)

Una aplicación web limpia y adaptable para gestionar una biblioteca personal, desarrollada con HTML, CSS y JavaScript puro como parte del currículo de [The Odin Project](https://theodinproject.com).

## Características

- **Añadir libros mediante modal nativo:** Utiliza la etiqueta semántica `<dialog>` de HTML5 con validación de formulario para registrar el título, autor, número de páginas y estado de lectura.
- **Renderizado dinámico de tarjetas:** Muestra cada libro en una cuadrícula adaptable con CSS Grid, incluyendo un borde izquierdo codificado por colores que indica de un vistazo si el libro está leído o pendiente.
- **Cambio interactivo de estado:** Permite alternar cualquier libro entre **Read** y **Not Read** con respuesta visual inmediata mediante métodos en el prototipo de JavaScript.
- **Eliminación de libros:** Borra libros de forma individual y precisa utilizando identificadores únicos generados con `crypto.randomUUID()`.
- **Vista de estantería vacía (*Empty State*):** Muestra un mensaje visual amigable cuando aún no hay libros en la colección.
- **Actualización segura del DOM (Anti-XSS):** Inserta los datos introducidos por el usuario mediante `.textContent` en lugar de interpolar HTML sin filtrar.

## Tecnologías utilizadas

- **HTML5:** Estructura semántica, etiquetas accesibles en formularios y ventana modal nativa `<dialog>`.
- **CSS3:** CSS Grid (`auto-fill` / `minmax`), Flexbox, pseudoclase relacional `:has()` y desenfoque de fondo (`backdrop-filter`).
- **JavaScript (ES6+):** Funciones constructoras, herencia prototípica (`Book.prototype.toggleRead`), métodos de arrays (`forEach`, `findIndex`, `splice`) y manipulación del DOM.

## Estructura del proyecto

```text
├── css/
│   └── style.css       # Diseño, estilos de tarjetas, estado vacío y modal
├── js/
│   └── library.js      # Constructor Book, array de estado y lógica de renderizado
└── index.html          # Estructura semántica, favicon SVG y formulario modal
```

## Cómo ejecutarlo en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/alvarogarcia1994/library
   ```
2. Entra en la carpeta del proyecto y abre `index.html` en tu navegador (o utiliza un servidor local como la extensión *Live Server* de VS Code).

## Agradecimientos

- Especificación del proyecto y recursos de aprendizaje proporcionados por el [Curso de JavaScript de The Odin Project](https://theodinproject.com).
