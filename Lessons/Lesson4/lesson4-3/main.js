// function calc (a, b){
//     let result = a + b;
//     return result;
// }
//
// let r1 = calc (10, 28);
// let r2 = calc (20, 22);
// let r3 = calc (13, 14);
// console.log(r1, r2, r3);

// function percentage (cash, per){
//     return cash / 100 * per;
// }
//
// function tax(sum){
//     return sum - percentage(sum, 20) - percentage(sum, 1.5);
// }
//
// let number = tax(10000);
// console.log(number);


// function userFilter (users){
//     for (user of users){
//         if (user.age > 30){
//             console.log(user);
//         }
//     }
// }

let users = [
    {id: 1, name: 'vasya', age: 32, status: true},
    {id: 2, name: 'olya', age: 30, status: false},
    {id: 3, name: 'katya', age: 34, status: false},
    {id: 4, name: 'oleg', age: 28, status: true},
    {id: 5, name: 'dima', age: 31, status: false},
];
userFilter(users);

function userFilter (users){
    let filteredUsers = [];
    for (const user of users){
        if (user.age > 30){
            filteredUsers.push(user);
        }
    }
    return filteredUsers;
}

let filter = userFilter(users);
console.log(filter);


