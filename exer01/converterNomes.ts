const nomes: string[] = ["Carlos", "Ana", "João", "Matheus", "Sara"];

const novosNomes:string[] = nomes.map(nome => {
  return nome.toUpperCase();
});

console.log(novosNomes);