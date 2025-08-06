var usuarios = [{ nome: "Carlos", idade: 19 }, { nome: "Sara", idade: 20 }, { nome: "João Pedro", idade: 12 }, { nome: "Yamal", idade: 17 }, { nome: "Ana", idade: 19 }, { nome: "Neymar", idade: 31 }, { nome: "Valle mc", idade: 14 }];
var maioresIdade = usuarios.filter(function (user) {
    return user.idade >= 18;
});
console.log(maioresIdade);
