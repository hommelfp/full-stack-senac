
let valororiginal = 350;
let desconto = 0.15;
let valorcomdesconto = valororiginal-(valororiginal*desconto);
let parcela = valororiginal/3;
let precofinal = parcela*3;

console.log('O valor original é: '+valororiginal);
console.log('O valor com desconto é: '+valorcomdesconto);
console.log('O preço final é: '+precofinal);
console.log('O valor de cada parcela é: '+parcela);