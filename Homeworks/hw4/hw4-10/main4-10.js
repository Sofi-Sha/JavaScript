function minValue (numbers){
    let min = numbers [0];
    for (let i = 1; i < numbers.length; i++) {
        let number = numbers[i];
        if (number < min){
            min = number;
        }
    }
    return min;
}

console.log(minValue([1, 2, 3, 4, 5, 1290, 123, -1, 0]));
