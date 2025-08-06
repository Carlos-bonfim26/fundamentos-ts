var salarios = [2500, 3200, 4100, 9000, 25];
var salariosSomados = salarios.reduce(function (total, num) {
    return total + num;
});
console.log(salariosSomados);
