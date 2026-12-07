
//Operações em JS (Javascript)

let preco = 50;
let qtd = 3;
let total = preco*qtd;

console.log(total);
console.log(2*total);
console.log(total/2);
console.log(50 % 3);

let comprimento = 20;
let largura = 12;
let perimetro = (2*largura)+(2*comprimento);
let area = largura*comprimento;

console.log("O perímetro é: "+ perimetro);
console.log("A área total é: " + area);
console.log("O custo total da cerca é: " + perimetro*35);

let comp2 = 8;
let larg2 = 5;
let espessura = 0.10;
let custoareia = 120;

let area2 = comp2*larg2;
let volume = comp2*larg2*espessura;
let custo = custoareia*volume;

console.log("A área total é: "+ area2 + " m2");
console.log("A volume total é: " + volume + " m3");
console.log("O custo total é: R$ " + custo );
