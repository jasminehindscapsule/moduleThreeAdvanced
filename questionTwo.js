const delayMsg = (msg) => {
  console.log(`This message will be printed after a delay: ${msg}`);
}

const delayedMessage5 = () => {setTimeout(delayMsg, 15000, "#5: Delayed by 15s")};


setTimeout(delayMsg, 100, "#1: Delayed by 100ms");
setTimeout(delayMsg, 20, "#2: Delayed by 20ms");
setTimeout(delayMsg, 0, "#3: Delayed by 0ms");
delayMsg("#4: Not delayed at all");
clearTimeout(delayedMessage5);

// a) Number 4 will be printed first, then 3, 2, 1. Number 4 is printed immediately because no delay is set, and even though 3 has a delay of 0s, 4 is executed before the event loop processes the delayed functions. Number 2 will be printed after 20ms, and number 1 will be printed last after 100ms.
