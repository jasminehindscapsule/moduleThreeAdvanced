function makeCounter(startFrom, incrementBy) {
  return function () {
    startFrom += incrementBy;
    console.log(startFrom);
    return startFrom;
  };
}

let counter1 = makeCounter(0, 2);
let counter2 = makeCounter(5, 3);

counter1(); // 1
counter1(); // 2
counter1();
counter2();
counter2();
counter2();