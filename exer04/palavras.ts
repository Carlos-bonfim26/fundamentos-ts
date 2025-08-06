//Contar Palavras Longas
const linguagens: string[] = ["Javascript", "TypeScript", "Java", "php", "mysql", "React", "Bootstrap"]
// Use filter + length.

const palavrasLongas:string[]= linguagens.filter((e)=>{
    let nLetras = e.length;
    return nLetras >=8;
})

console.log(palavrasLongas);