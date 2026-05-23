
// function printFibonacci() {
//   let sum = 1;
//   let previousSum = 1;
//   let tempSum = 0;
//   let a = 0;

//   const interval = setInterval(() => {
//     if (a === 0) {
//       console.log(0);
//     } else if (a === 1 || a === 2) {
//       console.log(1);
//     } else {
//       tempSum = sum;
//       sum = sum + previousSum;
//       previousSum = tempSum;
//       console.log(sum);
//     }

//     a++;

//   }, 500); 

// };

// printFibonacci();

function printFibonacciTimeouts(limit) {
  let sum = 1;
  let previousSum = 1;
  let tempSum = 0;

  for (let a = 0; a < limit; a++) {
    let value;

    if (a === 0) value = 0;
    else if (a === 1 || a === 2) value = 1;
    else {
      tempSum = sum;
      sum = sum + previousSum;
      previousSum = tempSum;
      value = sum;
    }

    setTimeout(() => console.log(value), a * 500);
  }
}

printFibonacciTimeouts(10);