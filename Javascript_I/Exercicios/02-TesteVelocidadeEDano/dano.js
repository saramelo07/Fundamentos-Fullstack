const attacker = prompt("Digite o nome do personagem atacante:");
const attackPower = parseFloat(prompt("Digite o poder de ataque do personagem atacante:"));
const defender = prompt("Digite o nome do personagem defensor:");
const defensePower = parseFloat(prompt("Digite o poder de defesa do personagem defensor:"));
const hasShield = prompt("O personagem defensor possui escudo? (sim/não)");
let hitPoints = parseFloat(prompt("Digite os pontos de vida do personagem defensor:"));

let damageCaused = 0;

if (attackPower > defensePower && hasShield === "não") {
    damageCaused = attackPower - defensePower;
} else if (attackPower > defensePower && hasShield === "sim") {
    damageCaused = (attackPower - defensePower) / 2;
}

hitPoints -= damageCaused;

alert(attacker + "\ncausou " + damageCaused + " pontos de dano em " + defender + ".\n");
alert(attacker + "\n Poder de Ataque: " + attackPower + "\n\n" + defender + "\n Pontos de Vida: " + hitPoints + "\n Poder de Defesa: " + defensePower + "\n Possui Escudo: " + hasShield);