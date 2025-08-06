//Formatar Preços com R$
var valores = [2500.65, 17.89, 6, 25.5, 44, 10.99];
var precos = valores.map(function (e) {
    return "R$ ".concat(e.toFixed(2).replace('.', ','));
});
// Use map para formatar como "R$ 10,50"
precos.forEach(function (e) {
    console.log(e);
});
