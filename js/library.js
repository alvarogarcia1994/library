// Variables & DOM Selectors
const myLibrary = [];
const openModalBtn = document.querySelector('.btn-primary');
const closeModalBtn = document.querySelector('.btn-warning');
const modal = document.querySelector('.modal-overlay');
const libraryGrid = document.querySelector('.library-grid');
const bookForm = document.querySelector('form');

// Book Constructor
function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Prototype method to toggle read status
Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

// Core Library Functions
function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

function deleteBook(id) {
    const index = myLibrary.findIndex((book) => book.id === id);
    if (index !== -1) {
        myLibrary.splice(index, 1);
        displayBooks();
    }
}

function displayBooks() {
    libraryGrid.innerHTML = '';

    if (myLibrary.length === 0) {
        libraryGrid.innerHTML = `
            <li class="empty-state">
                <svg xmlns="http://w3.org" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path>
                </svg>
                <h3>Your shelf is empty</h3>
                <p>Click "Add Book" in the top right to start building your collection.</p>
            </li>
        `;
        return;
    }

    myLibrary.forEach((book) => {
        const card = document.createElement('li');
        card.classList.add('book-card');
        card.dataset.id = book.id;

        const statusText = book.read ? 'Read' : 'Not Read';
        const statusClass = book.read ? 'read' : 'not-read';

        card.innerHTML = `
            <h3 class="book-title"></h3>
            <p class="book-author"></p>
            <p class="book-pages"></p>
            <div class="card-actions">
                <button type="button" class="btn-status ${statusClass}">${statusText}</button>
                <button type="button" class="btn-delete">Delete</button>
            </div>
        `;

        card.querySelector('.book-title').textContent = book.title;
        card.querySelector('.book-author').textContent = `by ${book.author}`;
        card.querySelector('.book-pages').textContent = `${book.pages} pages`;

        const deleteBtn = card.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => {
            deleteBook(book.id);
        });

        const statusBtn = card.querySelector('.btn-status');
        statusBtn.addEventListener('click', () => {
            book.toggleRead();
            displayBooks();
        });

        libraryGrid.appendChild(card);
    });
}

// Event Listeners
openModalBtn.addEventListener('click', () => {
    modal.showModal();
});

closeModalBtn.addEventListener('click', () => {
    bookForm.reset();
    modal.close();
});

bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.querySelector('#title').value.trim();
    const author = document.querySelector('#author').value.trim();
    const pages = Number(document.querySelector('#pages').value);
    const isRead = document.querySelector('#is-read').checked;

    addBookToLibrary(title, author, pages, isRead);
    displayBooks();

    bookForm.reset();
    modal.close();
});

// Initial Render
displayBooks();