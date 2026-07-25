console.log('1. Створити пустий масив та :');
console.log('a. заповнити його 50 парними числами за допомоги циклу.');
let evenNumbers = [];
for (let i = 2; evenNumbers.length <50; i += 2){
    evenNumbers.push(i);
}
console.log(evenNumbers);

console.log('b. заповнити його 50 непарними числами за допомоги циклу.')
let oddNumbers = [];
for (let i = 1; oddNumbers.length < 50; i += 2){
    oddNumbers.push(i);
}
console.log(oddNumbers);

console.log('c. Заповнити масив 20-ма рандомними числами.')
let randomNumbers = [];
for (let i = 0; i < 20; i++){
    randomNumbers.push(Math.floor(Math.random() * 100));
}
console.log(randomNumbers);

console.log('d. Заповнити масив 20-ма рандомними числами в діапазоні від 8 до 732');
let rangeRandomNumbers = [];
let min = 8;
let max = 732;

for (let i = 0; i < 20; i++){
    let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    rangeRandomNumbers.push(randomNumber);
}
console.log(rangeRandomNumbers);


console.log('2. Вивести за допомогою console.log кожен третій елемент. (Беру за основу масив з 1d')

for (let i = 2; i < rangeRandomNumbers.length ; i+=3){
    console.log(rangeRandomNumbers[i]);
}

console.log('3. Вивести за допомогою console.log кожен третій елемент, тільки якщо цей елемент є парним.');
for (let i = 2; i <rangeRandomNumbers.length ; i+=3){
    if (rangeRandomNumbers[i] % 2 === 0){
        console.log(rangeRandomNumbers[i]);
    }
}

console.log('4. Вивести за допомогою console.log кожен третій елемент, тільки якщо цей елемент є парним, та записати їх в новий масив');
let evenThirds = [];
for (let i = 2; i < rangeRandomNumbers.length ; i+=3){
    if (rangeRandomNumbers[i] % 2 === 0){
        console.log(rangeRandomNumbers[i]);
        evenThirds.push(rangeRandomNumbers[i]);
    }
}
console.log('Новий масив:', evenThirds);

console.log('5. Вивести кожен елемент масиву, сусід справа якого є парним');
let exampleArray = [1, 2, 3, 5, 7, 9, 56, 8, 67];
for (let i = 0; i < exampleArray.length - 1; i++){
    if (exampleArray[i + 1] % 2 === 0){
        console.log(exampleArray[i]);
    }
}

let payment = [100,250,50,168,120,345,188];
let totalSum = 0;
for (let i = 0; i < payment.length; i++){
    totalSum += payment[i];
}
let averageCheck = totalSum / payment.length;
console.log('Середній чек:', averageCheck);


console.log('7. Створити масив з рандомними значеннями, помножити всі його елементи на 5 та перемістити їх в інший масив.')
let arr = [250,50,168,120,345];
let multipliedArr = [];
for (let i = 0; i < arr.length; i++){
    multipliedArr.push(arr[i] * 5);
}
console.log(multipliedArr);

console.log('8. Створити масив з будь-якими значеннями (стрінги, числа, і тд…). пройтись по ньому, і, якщо елемент є числом, додати його в інший масив.')

let mixedArray = ['okten', 5, false, 'hello', 345, true, false, 14, 0, 'world', '100'];
let numbersOnly = [];
for (let i = 0; i < mixedArray.length; i++){
    if (typeof mixedArray[i] === 'number'){
        numbersOnly.push(mixedArray[i]);
    }
}

console.log(numbersOnly);





