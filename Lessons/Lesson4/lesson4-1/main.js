function writer (productTitle, price, desc) {
    document.write(
        `
        <div>
           <h2>${productTitle} ${price}</h2>
           <p>${desc}</p>
        </div>
        `
    );
}

writer('milk', 45, 'some milk');
writer('juice', 30, 'some juice');

function printerArray (array){
    for (const item of array){
        console.log(item);
    }
}

let users = [
    {id: 1, name: 'vasya', age: 32, status: true},
    {id: 2, name: 'petya', age: 30, status: false},
    {id: 3, name: 'olya', age: 31, status: false},
    {id: 4, name: 'katya', age: 32, status: true},
];

printerArray(users);
