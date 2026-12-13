# Library

Odin Library 📚

A clean, responsive personal reading tracker built as part of The Odin Project curriculum. This project focuses on Object-Oriented Programming (OOP) in JavaScript, custom form validation using the Constraint Validation API, and an editorial-inspired UI design.

✨ Features

• Add & Manage Books: Easily add new books with title, author, page count, and reading status through an accessible native <dialog> modal.
• Dynamic Status Toggle: Switch books between Read and Not Read with instant visual feedback on the book cards.
• Delete Functionality: Remove books from the collection with automatic empty-state handling when the shelf is clear.
• Custom Form Validation: Real-time input validation preventing empty whitespace strings, invalid page numbers, or incomplete entries.

🛠️ Built With

• HTML5: Semantic markup (<header>, <main>, <dialog>, <ul>) and accessible ARIA attributes.
• CSS3: Custom properties (:root), CSS Grid (auto-fill + minmax), Flexbox, modern :has() relational pseudo-class, and :user-invalid / :user-valid form states.
• JavaScript (ES6+): Class-based architecture (Book and Library classes), DOM manipulation, and the Constraint Validation API (setCustomValidity(), reportValidity()).
• Typography: Google Fonts pairing Lora (serif headings) with Plus Jakarta Sans (clean sans-serif UI).

🧠 What I Learned & Refactored

1. From Constructors to ES6 Classes: Initially built using constructor functions and Object.prototype, the codebase was refactored into Book and Library classes to better encapsulate data logic and separate it from DOM rendering.
2. Constraint Validation API: Replaced default browser validation with custom JavaScript validation rules (novalidate + setCustomValidity) to ensure clean data (e.g., trimming whitespace and enforcing whole page numbers).
3. Editorial UI Aesthetic: Designed a warm, paper-inspired color palette (#f8f5f0 background, #1e3a2f forest green accents) to create a distraction-free reading environment.

🚀 Live Demo

• View Live Project (Update with your GitHub Pages link)

🙏 Acknowledgments

• Project idea and curriculum by The Odin Project.

