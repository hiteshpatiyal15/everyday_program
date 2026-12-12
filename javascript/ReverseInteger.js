let number = -213;
console.log(`Original Number is: ${number}`);
const reverse = (num)=> {
    let reverseNumber = 0;
    let absNum = Math.abs(num) // Converts -231 to 234
    while (absNum > 0) {
        let lastDigit = absNum % 10;
        reverseNumber = reverseNumber * 10 + lastDigit;
        absNum = Math.floor(absNum / 10); // drops the decimal point
    }
    return reverseNumber * Math.sign(num); // Restores the negative sign (-1)
}

console.log(`Revers number is ${reverse(number)}`);
