//Contar Palavras Longas
var linguagens = ["Javascript", "TypeScript", "Java", "php", "mysql", "React", "Bootstrap"];
// Use filter + length.
var palavrasLongas = linguagens.filter(function (e) {
    var nLetras = e.length;
    return nLetras >= 8;
});
console.log(palavrasLongas);
