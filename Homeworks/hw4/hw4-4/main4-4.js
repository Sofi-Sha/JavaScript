let users = [
    {id: 1, name: 'Vasya', age: 31, status: false},
    {id: 2, name: 'Olya', age: 29, status: true},
    {id: 3, name: 'Petya', age: 30, status: true},
]

function foobar (array){
    for (const item of array){
        console.log(item);
    }
}
foobar(users);
