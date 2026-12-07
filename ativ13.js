

let cupom1 = true;
let cupom2 = true;
let cupom3 = false;
let cupom4 = true;

let desconto = 0.2;

let compra1 = 120;
let compra2 = 150;
let compra3 = 160;
let compra4 = 170;

let cupomusuario1ativo = true;
let cupomusuario2ativo = false;
let cupomusuario3ativo = true;
let cupomusuario4ativo = true;

let cupomusuario1usado = true;
let cupomusuario2usado = true;
let cupomusuario3usado = true;
let cupomusuario4usado = true;

console.log('Compra cliente 1 sem desconto?')
console.log(compra1);
console.log('Compra cliente 2 sem desconto?')
console.log(compra2);
console.log('Compra cliente 3 sem desconto?')
console.log(compra3);
console.log('Compra cliente 4 sem desconto?')
console.log(compra4);
console.log('Compra cliente 1 com desconto?')
console.log(compra1*desconto);
console.log('Compra cliente 2 com desconto?')
console.log(compra2*desconto);
console.log('Compra cliente 3 com desconto?')
console.log(compra3*desconto);
console.log('Compra cliente 4 com desconto?')
console.log(compra4*desconto);


console.log(' O cliente 1 está autorizado a utilizar o cupom?')
console.log((cupom1)&(cupomusuario1ativo));
console.log(' O cliente 2 está autorizado a utilizar o cupom?')
console.log((cupom2)&(cupomusuario2ativo));
console.log(' O cliente 3 está autorizado a utilizar o cupom?')
console.log((cupom3)&(cupomusuario3ativo));
console.log(' O cliente 4 está autorizado a utilizar o cupom?')
console.log((cupom4)&(cupomusuario4ativo));




