let products = [
    {
        title: 'milk',
        price: 22,
        image: 'https://yagotynkids.com.ua/ru/content/images/products/product/moloko-32_tga500.png'
    },
    {
        title: 'juice',
        price: 27,
        image: 'https://mini-bar.com.ua/content/images/2/419x500l50nn0/sik-smak-yabluchnyi-1l-rykep-33713533372716.png'
    },
    {
        title: 'tomato',
        price: 47,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHFj1GWDtf_4kZC7lt0CGuMSIYMEeTGOyuVZzxmNSUTw&s=10'
    },
    {
        title: 'tea',
        price: 15,
        image: 'https://monzilfoods.com/uploads/collection/sm/artcup-100p-sm.png'
    },

];



for (const product of products) {
    document.write(`
   <div class="product-card">
        <h3 class="product-title">${product.title}. Price – ${product.price}</h3>
        <img src="${product.image}" alt="" class="product-image">
   </div>
`);
}
