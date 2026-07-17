let users = [
    {name:'vasya', age: 31, status: false},
    {name:'petya', age: 29, status: false},
    {name:'olya', age: 28, status: true},
    {name:'slava', age: 30, status: false},
    {name:'katya', age: 27, status: true},
    {name:'sonya', age: 29, status: true},
    {name:'dima', age: 32, status: false},
    {name:'lida', age: 32, status: true},
    {name:'kolya', age: 26, status: false},
    {name:'anna', age: 31, status: false},
    {name:'tanya', age: 29, status: false},
];

debugger;

for (let user of users) {
    console.log(user.name);
}

// for (let user of users) {
//     if (!user.status) {
//         console.log(user);
//     }
// }
