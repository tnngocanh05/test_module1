
function sumOfDivisors(n) {
    let sum = 0;
    for (let i = 1; i <= n / 2; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }
    return sum;
}


function isAmicable(a, b) {
    if (a <= 0 || b <= 0 || !Number.isInteger(a) || !Number.isInteger(b)) {
        return false;
    }

    return sumOfDivisors(a) === b && sumOfDivisors(b) === a;
}


console.log(isAmicable(220, 284)); 
console.log(isAmicable(123, 456)); 
