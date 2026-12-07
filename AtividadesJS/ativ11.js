
let compra1 = 250;
let compra2 = 100;
let compra3 = 300;
let compra4 = 150;
let compra5 = 200;

let premium1 = false;
let premium2 = true;
let premium3 = true;
let premium4 = false;
let premium5 = false;

let areadecobertura1 = true;
let areadecobertura2 = true;
let areadecobertura3 = false;
let areadecobertura4 = true;
let areadecobertura5 = true;

console.log('O cliente 1 tem direito a frete grátis?')
console.log((compra1>=250) & (premium1) & (areadecobertura1));
console.log('O cliente 2 tem direito a frete grátis?')
console.log((compra2>=250) & (premium2) & (areadecobertura2));
console.log('O cliente 3 tem direito a frete grátis?')
console.log((compra3>=250) & (premium3) & (areadecobertura3));
console.log('O cliente 4 tem direito a frete grátis?')
console.log((compra4>=250) & (premium4) & (areadecobertura4));
console.log('O cliente 5 tem direito a frete grátis?')
console.log((compra5>=250) & (premium5) & (areadecobertura5));