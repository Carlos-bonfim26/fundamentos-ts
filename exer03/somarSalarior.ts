const salarios: number[] = [2500, 3200, 4100, 9000, 25];

const salariosSomados: number= salarios.reduce((total, num)=>{
    return total + num;
})
console.log(salariosSomados);