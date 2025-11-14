function isPrime (num) {
    if (num <= 1) return false;

    for (let i = 2; i <= (num); i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
      // Test krne k liy 
console.log(isPrime(11)); // true


//prime number function
function evenOdd(num) {
    if (num % 2 === 0) {
        return  true;  // even number
    } else {
        return false;  // odd number
    }
}

// Test krne k liy 
console.log(evenOdd( 10)); // true
