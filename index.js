
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question("Digite seu peso (kg): ", (peso) => {

  rl.question("Digite sua altura (m): ", (altura) => {
    

    peso = parseFloat(peso);
    altura = parseFloat(altura);

    const imc = peso / (altura * altura);

    console.log("\nSeu IMC é " + imc.toFixed(2) + ".");

    if (imc < 18.5) {
      console.log("Você está abaixo do peso!");
    } else if (imc >= 18.5 && imc < 24.9) {
      console.log("Parabéns! Seu peso está adequado");
    } else if (imc >= 25 && imc < 29.9) {
      console.log("Atenção!!! Você está com sobrepeso");
    } else {
      console.log("Você está com obesidade. Procure um médico");
    }

    rl.close();
  });
});


