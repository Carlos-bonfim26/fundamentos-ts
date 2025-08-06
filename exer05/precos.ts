//Formatar Preços com R$
const valores:number[] = [2500.65, 17.89, 6, 25.5, 44, 10.99];

const precos:string[] = valores.map(e=>{
    return `R$ ${e.toFixed(2).replace('.', ',')}`;
})
// Use map para formatar como "R$ 10,50"

precos.forEach(e =>{
    console.log(e);
})