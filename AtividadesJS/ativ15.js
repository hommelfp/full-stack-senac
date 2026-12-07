
let Preçounitário = 120;
let Quantidadesolicitada = 3;
let Quantidadeemestoque = 10;
let Percentualdedesconto = 0.1;
let Valordofrete = 25;
let Saldodisponível = 400;
let Clienteautenticado = true;
let Contabloqueada = false;
let Clientepremium = false;
let Endereçoválido = true;
let Pagamentoautorizado = true;
let CompraComFreteGratis = (Preçounitário*Quantidadesolicitada)-((Preçounitário*Quantidadesolicitada)*Percentualdedesconto);

console.log('Valor do subtotal: ')
console.log(Preçounitário*Quantidadesolicitada);
console.log('Valor do desconto: R$')
console.log((Preçounitário*Quantidadesolicitada)*Percentualdedesconto);
console.log('Valor do subtotal com desconto: R$')
console.log((Preçounitário*Quantidadesolicitada)-((Preçounitário*Quantidadesolicitada)*Percentualdedesconto));
console.log('Valor total sem frete: R$')
console.log(CompraComFreteGratis);
console.log('Valor total com frete: R$')
console.log(((Preçounitário*Quantidadesolicitada)-((Preçounitário*Quantidadesolicitada)*Percentualdedesconto))-Valordofrete);
console.log('O cliente tem direito ao desconto? ')
console.log((((Preçounitário*Quantidadesolicitada)*Percentualdedesconto)>=300)&(Clientepremium==true));
console.log('O pedido pode ser finalizado? ')
console.log((Clienteautenticado==true)&(Contabloqueada==false)&(Quantidadesolicitada>0)&(Saldodisponível>Quantidadesolicitada)&(Endereçoválido==true)&(Pagamentoautorizado==true)&(Saldodisponível>CompraComFreteGratis));
