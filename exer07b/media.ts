//Média de Notas
const nums:number[] = [10, 7, 5, 6];
// Use reduce.
const soma:number = nums.reduce((total, n)=>{
    return  (total + n);
})
const media = soma / nums.length;

console.log(media.toFixed(2).replace('.', ','));