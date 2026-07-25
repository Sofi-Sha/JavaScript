function userFactory (id, name, age, status){
    let user = {
        id: id,
        name: name,
        age: age,
        status: status,
    }
    return user;
}

let u1 = userFactory(1, 'kokos', 123, false);
let u2 = userFactory(2, 'abrikos', 234, true);
let u3 = userFactory(3, 'tomat', 345, true);
console.log(u1);
console.log(u2);
console.log(u3);
