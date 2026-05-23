function printMe() {
console.log('printing debounced message')
}

printMe = debounce(printMe);
ms = 

//a)
// function debounce(printMe, delay = 1000) {
   // let timeoutId;
   // return function() {
  //      clearTimeout(timeoutId);
  //      timeoutId = setTimeout(printMe, delay);
  //  };
// };

function debounce(printMe, ms) {
   let timeoutId;
    return function() {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(printMe, ms);
    };
};

//create this debounce function for a)
//fire off 3 calls to printMe within 300ms - only the LAST one should print, after 1000ms of no calls
setTimeout( printMe, 100);
setTimeout( printMe, 200);
setTimeout( printMe, 300);