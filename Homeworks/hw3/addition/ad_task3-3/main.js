let numbers = [2, 17, 13, 6, 22, 31, 45, 66, 100, -18];


console.log('1. перебрати його циклом while');
let i = 0;
while (i < numbers.length) {
    let number = numbers[i];
    console.log(number);
    i++;
}

console.log('2. перебрати його циклом for');

for (let i2 = 0; i2 < numbers.length; i2++) {
    console.log(numbers[i2]);
}

console.log('3. перебрати циклом while та вивести  числа тільки з непарним індексом');

let i3 = 0;
while (i3 < numbers.length) {
    if (i3 % 2 !== 0) {
        console.log(`Індекс ${i3}:`, numbers[i3]);
    }
    i3++;
}

console.log('4. перебрати циклом for та вивести  числа тільки з непарним індексом')

for (let i4 = 0; i4 < numbers.length; i4++) {
    if (i4 % 2 !==0){
        console.log(`Індекс ${i4}:`, numbers[i4]);
    }
}

console.log('5. перебрати циклом while та вивести  числа тільки парні  значення')

let i5 = 0;
while (i5 < numbers.length) {
    if (numbers[i5] % 2 === 0) {
        console.log(numbers[i5]);
    }
    i5++;
}

console.log('6. перебрати циклом for та вивести  числа тільки парні  значення')

for (let i6 = 0; i6 < numbers.length; i6++) {
    if (numbers[i6] % 2 === 0) {
        console.log(numbers[i6]);
    }
}

console.log('7. замінити кожне число, кратне 3, на слово “okten”')

let numbersCopy = [2, 17, 13, 6, 22, 31, 45, 66, 100, -18];
for (let i7 = 0; i7 < numbers.length; i7++) {
    if (numbersCopy[i7] % 3 === 0) {
        numbersCopy[i7] = 'okten';
    }
}
console.log(numbersCopy);

console.log('8. вивести масив у зворотньому порядку.');

for (let i8 = numbers.length - 1; i8 >= 0; i8--) {
    console.log(numbers[i8]);
}

console.log('9. всі попередні завдання (окрім 8), але у зворотньому циклі (задом наперед)')

console.log('9.1. while зворотний')
let i9_1 = numbers.length - 1;
while (i9_1 >= 0) {
    console.log(numbers[i9_1]);
    i9_1--;
}

console.log('9.2. for зворотний ')
for (let i9_2 = numbers.length -1; i9_2>= 0; i9_2--) {
    console.log(numbers[i9_2]);
}

console.log('9.3. while зворотний (непарний індекс)')
let i9_3 = numbers.length - 1;
while (i9_3 >= 0) {
    if (i9_3 % 2 !== 0) {
        console.log(`Індекс ${i9_3}:`, numbers[i9_3]);
    }
    i9_3--;
}

console.log('9.4. for зворотний (непарний індекс)')
for (let i9_4 = numbers.length - 1; i9_4 >= 0; i9_4--) {
    if (i9_4 % 2 !== 0) {
        console.log(`Індекс ${i9_4}:`, numbers[i9_4])
    }
}

console.log('9.5. while зворотний (парні значення)')
let i9_5 = numbers.length - 1;
while(i9_5 >= 0) {
    if(numbers[i9_5] % 2 === 0) {
        console.log (numbers[i9_5]);
    }
    i9_5--;
}

console.log('9.6. for зворотний (парні значення')
for (let i9_6 = numbers.length - 1; i9_6 >= 0; i9_6--) {
    if (numbers[i9_6] % 2 === 0) {
        console.log (numbers[i9_6]);
    }
}

console.log('9.7. заміна кратних 3 зворотним циклом')
let numbersCopyReverse = [2, 17, 13, 6, 22, 31, 45, 66, 100, -18];
for (let i9_7 = numbersCopyReverse.length - 1; i9_7 >= 0; i9_7--) {
    if (numbersCopyReverse[i9_7] % 3 === 0) {
        numbersCopyReverse[i9_7] = 'okten';
    }
    console.log(numbersCopyReverse[i9_7]);
}

