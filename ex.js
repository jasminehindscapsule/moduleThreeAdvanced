function printFibonacciTimeouts(n) {
  let sum = 1;
  let previousSum = 1;
  let tempSum = 0;

  for (let a = 0; a < n; a++) {
    let value;

    if (a === 0) value = 0;
    else if (a === 1 || a === 2) value = 1;
    else {
      tempSum = sum;
      sum = sum + previousSum;
      previousSum = tempSum;
      value = sum;
    }

    setTimeout(() => console.log(value), a * 500); // staggered + captured
  }
}

printFibonacciTimeouts(10);