let user = {
    id: 1,
    name: "John",
};

user.age = 20;
console.log(user);

user.status = false;
console.log(user);

delete user.age
console.log(user);

user['address'] = 'Kiev';
console.log(user);
