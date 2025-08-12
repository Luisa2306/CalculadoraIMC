
let idades = [15, 20, 17, 22, 19];


for (let i = 0; i < idades.length; i++) {
    let idade = idades[i];

    if (idade >= 18) {
        console.log("Idade " + idade + " - Maior de idade.");
    } else {
        console.log("Idade " + idade + " - Menor de idade.");
    }
}
