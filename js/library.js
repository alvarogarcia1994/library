//Variables
const myLibrary = [];
const openModalBtn = document.querySelector('.btn-primary');
const closeModalBtn = document.querySelector('.btn-warning');
const modal = document.querySelector('.modal-overlay');
const libraryGrid = document.querySelector('.library-grid');
const bookForm = document.querySelector('form');

openModalBtn.addEventListener('click', () => {
    modal.showModal();
});

closeModalBtn.addEventListener('click', () => {
    modal.close();
});

// Updated constructor with ID
function Book(title, author, pages, read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Prototype method to handle the state if the book are read or not.
Book.prototype.toggleRead = function() {
    this.read = !this.read;
}


//Auxiliary function
function addBookToLibrary(title, author, pages, read){
    const newBook = new Book (title, author, pages, read);
    myLibrary.push(newBook);
}