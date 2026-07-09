let user1 = {
    id: 1,
    name: 'sofia',
    age: 23
}

console.log(user1);

let user2 = {
    id: 2,
    name: 'vasya',
    age: 25,
    skills: ['html', 'js', 'javascript'],
    wife: {
        name: 'katya',
        age: 20,
    },
    address: {
        country: 'Ukraine',
        city: 'Odessa',
    }
}

console.log(user2);
console.log(user2.name);
console.log(user2.skills[1]);
console.log(user2.wife.age);
console.log(user2.address.city);
