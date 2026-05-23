function multiply(a, b, c, d) {
    console.log( a * b * c * d);
}

Function.prototype.delay = function(ms) {
    let origFunc = this;
    return function(...args) {
        setTimeout(function() {
            origFunc.apply(this, args);
        }, ms);
    };
}

multiply.delay(1000)(5, 5, 5, 5); 
