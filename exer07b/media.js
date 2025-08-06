//Média de Notas
var nums = [10, 7, 5, 6];
// Use reduce.
var soma = nums.reduce(function (total, n) {
    return (total + n);
});
var media = soma / nums.length;
console.log(media.toFixed(2).replace('.', ','));
