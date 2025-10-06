const namePrimaryVeichle = prompt("Qual o nome do primeiro veículo?");
const speedPrimaryVeichle = parseFloat(prompt("Qual a velocidade do primeiro veículo? (em km/h)"));
const nameSecondaryVeichle = prompt("Qual o nome do segundo veículo?");
const speedSecondaryVeichle = parseFloat(prompt("Qual a velocidade do segundo veículo? (em km/h)"));

const x = parseFloat(speedPrimaryVeichle);
const y = parseFloat(speedSecondaryVeichle);

if (x > y) {
    alert('O veículo ' + namePrimaryVeichle + ' é mais rápido que o veículo ' + nameSecondaryVeichle);
} else if (x < y) {
    alert('O veículo ' + nameSecondaryVeichle + ' é mais rápido que o veículo ' + namePrimaryVeichle);
} else (x === y) {
    alert('Os veículos ' + namePrimaryVeichle + ' e ' + nameSecondaryVeichle + ' possuem a mesma velocidade');
}