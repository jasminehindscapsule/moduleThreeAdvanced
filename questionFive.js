let car = {
make: "Porsche",
model: '911',
year: 1964,

description() {
console.log(`This car is a ${this.make} ${this.model} from ${this.year}`);
}
};

let clone = {...car, year:"1997"};
let clone1 = {...car, make:"Ferrari"}

clone.description();
setTimeout(clone1.description.bind(clone1), 200); 