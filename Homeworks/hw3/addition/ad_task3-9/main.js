let lettersArrFir = ['a', 'b', 'c'];
let wordOne = '';

for (let i = 0; i < lettersArrFir.length; i++) {
    wordOne += lettersArrFir[i];
}

console.log(wordOne);


let lettersArrSec = ['a', 'b', 'c'];
let wordSec = '';
let i = 0;
while (i < lettersArrSec.length) {
    wordSec += lettersArrSec[i];
    i++;
}
console.log(wordSec);

let lettersArrThird = ['a', 'b', 'c'];
let wordThird = '';
for (let letters of lettersArrThird) {
    wordThird += letters;
}
console.log(wordThird);










