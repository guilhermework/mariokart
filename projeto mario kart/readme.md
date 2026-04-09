<h1>Desafio de projeto do Felipão: Mario Kart.JS/Hexatombe</h1>

  <table>
        <tr>
            <td>
                <img src="./docs/OIP.webp" alt="HEXATOMBE" width="200">
            </td>
            <td>
                <b>Objetivo:</b>
                <p>Hexatombe é um RPG baseado na narrativa de Cellbit. O desafio é criar a lógica de confrontos entre personagens e assassinos, simulando batalhas por rodada e considerando seus atributos: HP, Velocidade, QI e Poder.</p>
            </td>
        </tr>
    </table>

<h2>Players</h2>
      <table style="border-collapse: collapse; width: 800px; margin: 0 auto;">
        <tr>
            <td style="border: 1px solid black; text-align: center;">
                <p>Labirinto</p>
                <img src="./docs/tmFefsG3WgBzzmH31sdlY.webp" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>HP:15</p>
                <p>Velocidade: 3</p>
                <p>QI: 10</p>
                <p>Poder: 4</p>
            </td>
             <td style="border: 1px solid black; text-align: center;">
                <p>Jae/X</p>
                <img src="./docs/Portrait_de_Jae_em_Hexatombe.webp" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Hp:22</p>
                <p>Velocidade: 5</p>
                <p>QI: 4</p>
                <p>Poder: 3</p>
            </td>
              <td style="border: 1px solid black; text-align: center;">
                <p>tuco/dalmo</p>
                <img src="./docs/OIP (1).webp" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Hp: 40</p>
                <p>Velocidade: 5</p>
                <p>Qi: 3</p>
                <p>Poder: 5</p>
            </td>
        </tr>
        <tr>
            <td style="border: 1px solid black; text-align: center;">
                <p>Bowser</p>
                <img src="./docs/OIP (2).webp" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Hp: 32</p>
                <p>Velocidade: 5</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Henri</p>
                <img src="./docs/OIP (3).webp" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Hp: 12</p>
                <p>Velocidade: 4</p>
                <p>QI: 3</p>
                <p>Poder: 4</p>
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>kemi</p>
                <img src="./docs/OIP.jpg" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid black; text-align: center;">
                <p>Hp: 17</p>
                <p>Velocidade: 6</p>
                <p>Manobrabilidade: 5</p>
                <p>Poder: 2</p>
            </td>
        </tr>
    </table>

<p></p>

<h3>🕹️ Regras & Mecânicas:</h3>

<b>Jogadores:</b>
<input type="checkbox" id="jogadores-item" />
<label for="jogadores-item">O computador deve receber dois personagens/assassinos para disputar o confronto em um objeto cada</label>

<b>Rodadas / Confrontos:</b>
<ul>
    <li><input type="checkbox" id="rodadas-1-item" /> 
        <label for="rodadas-1-item">O confronto será dividido em 5 rodadas.</label>
    </li>
    <li><input type="checkbox" id="rodadas-2-item" /> 
        <label for="rodadas-2-item">A cada rodada, será sorteado um tipo de desafio:</label>
        <ul>
            <li><input type="checkbox" id="rodadas-2-1-item" /> 
                <label for="rodadas-2-1-item">Ataque físico: rolar um dado de 6 lados e somar o atributo PODER. Quem perder perde um ponto de HP.</label>
            </li>
            <li><input type="checkbox" id="rodadas-2-2-item" /> 
                <label for="rodadas-2-2-item">Manobra ou fuga: rolar um dado de 6 lados e somar o atributo MANOBRABILIDADE/Velocidade. Quem vencer ganha um ponto de vantagem estratégica.</label>
            </li>
            <li><input type="checkbox" id="rodadas-2-3-item" /> 
                <label for="rodadas-2-3-item">Desafio mental: rolar um dado de 6 lados e somar o atributo QI. Quem perder pode perder um ponto ou sofrer penalidade estratégica.</label>
            </li>
            <li><input type="checkbox" id="rodadas-2-4-item" /> 
                <label for="rodadas-2-4-item">Nenhum personagem pode ter pontuação negativa ou HP abaixo de 0.</label>
            </li>
        </ul>
    </li>
</ul>

<b>Condição de vitória:</b>
<input type="checkbox" id="vitoria-item" />
<label for="vitoria-item">Ao final, vence quem acumulou mais pontos e manteve maior HP, representando o sobrevivente mais habilidoso da narrativa de Hexatombe.</label>