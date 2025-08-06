//Multiplicar Apenas os Pares
var values = [5, 4, 2, 1, 4, 7, 11];
// Use filter + map.
var pares = values.filter(function (e) { return e % 2 === 0; });
var val = 1;
var resultado = pares.map(function (e) {
    return val *= e;
});
resultado.reverse();
console.log(resultado[0]);
