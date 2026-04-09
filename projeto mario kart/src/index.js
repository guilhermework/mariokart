// ⚔️ PERSONAGENS HEXATOMBE


const tucoColosso = { Nome: "Tuco (dalmo/Colosso)", HP: 40, VELOCIDADE: 1, QI: 2, PODER: 10 };
const mariaX = { Nome: "Maria Helena (jae/X)", HP: 22, VELOCIDADE: 5, QI: 4, PODER: 3 };
const jasperMutilador = { Nome: "Jasper (Mutilador Noturno/aguiar)", HP: 32, VELOCIDADE: 5, QI: 3, PODER: 5 };
const lenaFantasma = { Nome: "Lena (fantasma/kemi)", HP: 17, VELOCIDADE: 6, QI: 5, PODER: 2 };
const remiLabirinto = { Nome: "Remi (??/Labirinto)", HP: 15, VELOCIDADE: 3, QI: 10, PODER: 4 };
const juan = { Nome: "Juan (ex-Henri)", HP: 12, VELOCIDADE: 4, QI: 3, PODER: 4 };

// Lista de todos os personagens
const personagens = [henry, aguiar, tucoColosso, mariaX, jasperMutilador, lenaFantasma, remiLabirinto, juan];

// 🎲 FUNÇÕES RPG
function RollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

function getRandomAction() {
    let random = Math.random();
    if (random < 0.4) return "ATAQUE";
    if (random < 0.7) return "DEFESA";
    return "ESPECIAL";
}

function logStatus(p1, p2) {
    console.log(`\n❤️ ${p1.Nome}: ${p1.HP} HP`);
    console.log(`❤️ ${p2.Nome}: ${p2.HP} HP\n`);
}

function calculateTurnOrder(p1, p2) {
    let init1 = RollDice() + p1.VELOCIDADE;
    let init2 = RollDice() + p2.VELOCIDADE;
    console.log(`🎲 Iniciativa: ${p1.Nome} (${init1}) vs ${p2.Nome} (${init2})`);
    return init1 >= init2 ? [p1, p2] : [p2, p1];
}

function attack(attacker, defender) {
    let attackRoll = RollDice() + attacker.PODER;
    let defenseRoll = RollDice() + defender.QI;
    console.log(`⚔️ ${attacker.Nome} atacando! (${attackRoll})`);
    console.log(`🛡️ ${defender.Nome} defendendo! (${defenseRoll})`);
    let damage = attackRoll - defenseRoll;
    if (damage > 0) {
        defender.HP -= damage;
        console.log(`💥 ${defender.Nome} sofreu ${damage} de dano!`);
    } else {
        console.log(`🌀 ${defender.Nome} bloqueou o ataque!`);
    }
}

function special(attacker, defender) {
    let roll = RollDice();
    console.log(`✨ ${attacker.Nome} usou habilidade especial! 🎲 (${roll})`);
    if (roll >= 4) {
        let damage = attacker.PODER + roll;
        defender.HP -= damage;
        console.log(`🔥 Ataque crítico! ${damage} de dano!`);
    } else {
        console.log(`❌ A habilidade falhou!`);
    }
}

function defend(player) {
    let heal = RollDice();
    player.HP += heal;
    console.log(`🧘 ${player.Nome} se defendeu e recuperou ${heal} HP`);
}

// 🏆 FUNÇÃO DE BATALHA
async function battle(p1, p2) {
    let turn = 1;
    console.log(`\n🔥 BATALHA COMEÇOU: ${p1.Nome} vs ${p2.Nome}\n`);
    while (p1.HP > 0 && p2.HP > 0) {
        console.log(`\n======== TURNO ${turn} ========`);
        let [first, second] = calculateTurnOrder(p1, p2);
        for (let player of [first, second]) {
            let enemy = player === p1 ? p2 : p1;
            if (enemy.HP <= 0) break;
            let action = getRandomAction();
            console.log(`\n🎯 ${player.Nome} escolheu: ${action}`);
            if (action === "ATAQUE") attack(player, enemy);
            else if (action === "DEFESA") defend(player);
            else special(player, enemy);
        }
        logStatus(p1, p2);
        turn++;
    }
    console.log("\n🏁 FIM DA BATALHA!");
    if (p1.HP > 0) console.log(`🏆 ${p1.Nome} venceu!`);
    else console.log(`🏆 ${p2.Nome} venceu!`);
}

// 🎲 FUNÇÃO PARA ESCOLHER 2 OPOSTOS ALEATORIAMENTE
function escolherDoisOponentes() {
    let copia = [...personagens];
    let index1 = Math.floor(Math.random() * copia.length);
    let p1 = copia.splice(index1, 1)[0];
    let index2 = Math.floor(Math.random() * copia.length);
    let p2 = copia[index2];
    return [p1, p2];
}

// 🌟 MAIN
(async function main() {
    console.log(`🎮 RPG HEXATOMBE INICIADO...\n`);

    const [oponente1, oponente2] = escolherDoisOponentes();
    console.log(`🎲 Roleta escolheu os lutadores: ${oponente1.Nome} vs ${oponente2.Nome}\n`);

    await battle(oponente1, oponente2);
})();