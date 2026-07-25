let numbers = [31, 20, 19, 38, 49, 39, 32, 36, 18, 46];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0){
        console.log(numbers[i]);
    }
}

let origArray = [9, 32, 39, 18, 42, 12, 37, 4, 23, 43];
let copyArray = [];
for (let i = 0; i < origArray.length; i++) {
    copyArray.push(origArray[i]);
}
console.log('Скопійований масив:', copyArray);




