//Multiplicar Apenas os Pares
const values: number[] = [5, 4,2,1,4, 7, 11];
// Use filter + map.
const pares:number[]= values.filter(e =>{return e % 2===0});

let val = 1;
const resultado:number[] = pares.map(e=>{
   return val *=e;
}) 
resultado.reverse();
console.log(resultado[0]);

