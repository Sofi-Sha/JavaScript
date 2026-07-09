let users = [
    {id: 1, name: 'vasya', age: 31, status: true, skills: ['html', 'python', 'js']},
    {id: 1, name: 'petya', age: 29, status: false, skills: ['html', 'java', 'js']},
    {id: 1, name: 'olya', age: 28, status: false, skills: ['html', 'python']},
    {id: 1, name: 'vika', age: 26, status: true, skills: ['html', 'java', 'js']},
];

console.log(users);

let user0 = users[0];
let user1 = users[1];
let user2 = users[2];
let user3 = users[3];

console.log(user3.skills[1]);

let skills = users['skills'];
console.log(user3.skills[1]);

console.log(user1.skills[2]);
