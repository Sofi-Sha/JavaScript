// let users = [
//     {name:'vasya', age: 31, status: false},
//     {name:'petya', age: 29, status: false},
//     {name:'olya', age: 28, status: true},
//     {name:'slava', age: 30, status: false},
//     {name:'katya', age: 27, status: true},
//     {name:'sonya', age: 29, status: true},
//     {name:'dima', age: 32, status: false},
//     {name:'lida', age: 32, status: true},
//     {name:'kolya', age: 26, status: false},
//     {name:'anna', age: 31, status: false},
//     {name:'tanya', age: 29, status: false},
// ];
//
// for (let i = 0; i<users.length; i++) {
//     let user = users[i];
//     document.write(`<h3> ${user.name} ${user.age} </h3>`)
// }

let products = [
    {
        title: 'milk',
        price: 22,
        image: 'https://yagotynkids.com.ua/ru/content/images/products/product/moloko-32_tga500.png'
    },
    {
        title: 'juice',
        price: 15,
        image: 'https://mini-bar.com.ua/content/images/2/419x500l50nn0/sik-smak-yabluchnyi-1l-rykep-33713533372716.png'
    },
    {
        title: 'tomato',
        price: 30,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHFj1GWDtf_4kZC7lt0CGuMSIYMEeTGOyuVZzxmNSUTw&s=10'
    },
    {
        title: 'tea',
        price: 35,
        image: 'https://monzilfoods.com/uploads/collection/sm/artcup-100p-sm.png'
    },

]

for (let i = 0; i < products.length; i++) {
    let product = products[i];
    document.write(`<div class="target">
                       <h2>${product.title} - ${product.price} UAH</h2>
                       <img src="${product.image}" alt="">
                    </div>`);
}
