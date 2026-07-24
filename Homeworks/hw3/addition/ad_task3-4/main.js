console.log('Створити масив з 10 числових елементів. Вивести в консоль всі його елементи в циклі.');

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

console.log('Створити масив з 10 строкових елементів. Вивести в консоль всі його елементи в циклі.')

let strings = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
for (let i = 0; i < strings.length; i++) {
    console.log(strings[i]);
}

console.log('Створити масив з 10 елементів будь-якого типу. Вивести в консоль всі його елементи в циклі.')

let array = [1, 'name', false, NaN, -123, 'age', false, undefined, [1, 2, 3], true];
let i = 0;
while (i < array.length) {
    let arr = array[i];
    console.log(arr);
    i++;
}

console.log('Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки булеві елементи')

let mixedArray = [10, 'okten', true, 15, false, true, 'hello', 1234, false, 'world'];
for (let i =0; i < mixedArray.length; i++) {
    if (typeof mixedArray[i] === 'boolean') {
        console.log(mixedArray[i]);
    }
}

console.log('Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки числові елементи');
let mixedArraySec = [1, 'vasya', false, true, 4, true, 'olga', 4567, true, 78];
for (let i =0; i < mixedArraySec.length; i++) {
    if (typeof mixedArraySec[i] === 'number') {
        console.log(mixedArraySec[i]);
    }
}

console.log('Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки рядкові елементи')
let mixedArrayThird = [2, 'Hello', true, 10, false, 'world!', 3,'It`s', false, 'Okten'];
for (let i =0; i < mixedArrayThird.length; i++) {
    if (typeof mixedArrayThird[i] === 'string') {
        console.log(mixedArrayThird[i]);
    }
}


console.log('Створити порожній масив. Наповнити його 10 елементами (різними за типами) через звернення до конкретних індексів. Вивести в консоль всі його елементи в циклі.')

let emptyArray = [];
emptyArray[0] = 'Hello';
emptyArray[1] = 1;
emptyArray[2] = true;
emptyArray[3] = false;
emptyArray[4] = 2;
emptyArray[5] = 'okten';
emptyArray[6] = true;
emptyArray[7] = -123;
emptyArray[8] = 'vasya';
emptyArray[9] = false;

for (let i =0; i < emptyArray.length; i++) {
    console.log(emptyArray[i]);
}


console.log('Створити цикл for на 10  ітерацій з кроком 1. Вивести поточний номер кроку через console.log та document.write')
document.write(`<div><h2>Цикл for на 10 ітерацій з кроком 1</h2></div>`);
for (let i = 0; i < 10; i++){
    console.log (i);
    document.write(`<h3>${i}</h3>`);
}

console.log('Створити цикл for на 100 ітерацій з кроком 1. Вивести поточний номер кроку через console.log та document.write')
document.write(`<div><h2>Цикл for на 100 ітерацій з кроком 1</h2></div>`);
for (let i = 0; i < 100; i++){
    console.log (i);
    document.write(`<h3>${i}</h3>`);
}

console.log('Створити цикл for на 100 ітерацій з кроком 2. Вивести поточний номер кроку через console.log та document.write')
document.write(`<div><h2>Цикл for на 100 ітерацій з кроком 2</h2></div>`);
for (let i = 0; i < 200; i += 2){
    console.log (i);
    document.write(`<h3>${i}</h3>`);
}

console.log('Створити цикл for на 100 ітерацій. Вивести тільки парні кроки. через console.log + document.write')
document.write(`<div><h2>Цикл for на 100 ітерацій, тільки парні кроки</h2></div>`);
for (let i = 0; i < 100; i++){
    if (i % 2 === 0) {
        console.log(i);
        document.write(`<h3>${i}</h3>`);
    }
}

console.log('Створити цикл for на 100 ітерацій. Вивести тільки непарні кроки. через console.log + document.write')
document.write(`<div><h2>Цикл for на 100 ітерацій, тільки непарні кроки</h2></div>`);
for (let i = 0; i < 100; i++){
    if(i % 2 !== 0) {
        console.log (i);
        document.write(`<h3>${i}</h3>`);
    }
}
