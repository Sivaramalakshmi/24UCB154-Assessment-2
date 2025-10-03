// Adding the integers in an array

function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

let array1 = [2, 5, 8, 10];

console.log("Array:", array1);
console.log("Sum:", sumArray(array1));
console.log("-----------------------");



// Counting the odd and even numbers in an array

function countOddEven(arr) {
    let oddCount = 0;
    let evenCount = 0;
    
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }
    
    return { odd: oddCount, even: evenCount };
}


let array2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

console.log("Array:", array1);
let result1 = countOddEven(array1);
console.log("Odd numbers:", result1.odd);
console.log("Even numbers:", result1.even);
console.log("-----------------------");



// Capitalize first letter of each word

function capitalizeWords(str) {
    let words = str.split(' ');
    let result = '';
    
    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        if (word.length > 0) {
            result += word[0].toUpperCase() + word.slice(1).toLowerCase();
        }
        if (i < words.length - 1) {
            result += ' ';
        }
    }
    
    return result;
}


let text1 = "hello world";


console.log("Original:", text1);
console.log("Result:", capitalizeWords(text1));
console.log("-----------------------");