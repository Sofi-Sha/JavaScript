// let user = {
//     id: 1,
//     name: 'John',
//     status: true
// }
//
// for (let fieldName in user) {
//     console.log(fieldName, user[fieldName])
// }

let users = [
    {name: 'vasya', age: 31, status: false},
    {name: 'petya', age: 30, status: true},
    {name: 'katya', age: 28, status: false},
    {name: 'lesya', age: 27, status: false},
    {name: 'oleg', age: 32, status: true},
    {name: 'ivan', age: 34, status: true},
    {name: 'dima', age: 29, status: true},
    {name: 'lida', age: 25, status: false}
]

for (const user of users) {

    for (const fieldName in user) {
        console.log(fieldName, user[fieldName]);
    }
    console.log(' ')
}
