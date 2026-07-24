// створити масив книжок (назва, кількість сторінок, автори , жанри).
//
// – знайти найбільшу книжку.
//
// – знайти книжку/ки з найбільшою кількістю жанрів
//
// – знайти книжку/ки з найдовшою назвою
//
// – знайти книжку/ки, які писали 2 автори
//
// – знайти книжку/ки, які писав 1 автор

let books = [
    {
        title: 'Harry Potter and the Philosopher`s Stone',
        pages: 352,
        authors: ['J.K. Rowling'],
        genres: ['Fantasy']
    },
    {
        title: 'The Lord of the Rings',
        pages: 1200,
        authors: ['J. R. R. Tolkien'],
        genres: ['High fantasy', 'Epic adventure']
    },
    {
        title: 'Good Omens',
        pages: 416,
        authors: ['Terry Pratchett', 'Neil Gaiman'],
        genres: ['Comedy', 'Fantasy', 'Apocalyptic fiction']
    },
    {
        title: 'Influence: The Psychology of Persuasion',
        pages: 592,
        authors: ['Robert B. Cialdini'],
        genres: ['Psychology', 'Business', 'self-help']
    },
    {
        title: 'The Talisman',
        pages: 800,
        authors: ['Stephen King', 'Peter Straub'],
        genres: ['Fantasy', 'Horror', 'Adventure']
    },
]

let biggestBook = books[0];
for (let i = 1; i < books.length; i++) {
    if (books[i].pages > biggestBook.pages) {
        biggestBook = books[i];
    }
}
console.log('The biggest book:', biggestBook);



let maxGenresCount = 0;
let maxBooks = [];
for (let i = 0; i < books.length; i++) {
    let currentCount = books[i].genres.length;

    if(currentCount > maxGenresCount) {
        maxGenresCount = currentCount;
        maxBooks = [books[i]];
    } else if (currentCount === maxGenresCount) {
        maxBooks.push(books[i]);
    }
}
console.log('The books with the greatest number of genres:', maxBooks);

let longestTitleBook = books[0];
for (let i = 1; i < books.length; i++) {
    if (books[i].title.length > longestTitleBook.title.length) {
        longestTitleBook = books[i];
    }
}
console.log('The book with the longest title:', longestTitleBook);

console.log('Books written by two authors:');
for (let i = 0; i < books.length; i++) {
    if (books[i].authors.length === 2){
        console.log(books[i]);
    }
}

console.log('The books written by one author:');
for (let i = 0; i < books.length; i++) {
    if (books[i].authors.length === 1){
        console.log(books[i]);
    }
}
