
let Idade = 28;
let Rendamensal = 3500;
let Valordoempréstimo = 12000;
let Quantidadedeparcelas = 24;
let Restriçõesfinanceiras = false;
let Empregoformal = true;
let Rendacomprovada = true;
let parcelasemdesconto = Valordoempréstimo/Quantidadedeparcelas;
let ValorMaxRendamensal = 0.3*Rendamensal;

console.log('Valor da parcela sem descontos do empréstimo?')
console.log(parcelasemdesconto);
console.log('Valor do percentual de comprometimento da renda?')
console.log((parcelasemdesconto/Rendamensal)*100);
console.log('Valor máximo permitido para a parcela?')
console.log(ValorMaxRendamensal);
console.log('O empréstimo poderá ser aprovado?')
console.log(((Idade>18)&(Idade<65))&(Rendamensal>2000)&(ValorMaxRendamensal>=parcelasemdesconto)&(Restriçõesfinanceiras==false)&(Empregoformal==true)&(Rendacomprovada==true))
