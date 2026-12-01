const form = document.getElementById("form-avaliacao");
const resultados = document.getElementById("descricao-resultados");

const selectIds = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9"];

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let countPf = 0;
    let countDev = 0;

    for (const id of selectIds) {
        const valor = Number(document.getElementById(id).value);

        if(valor === 0){
            continue; 
        }
        else if (valor === 1) {
            countPf++;
        } else if (valor === 4){
            countDev++;
            countPf++;
        }else{
            countDev++;
        }
    }

    resultados.textContent = "";
    const res = document.createElement("p");

    if (countPf === countDev) {
        res.textContent = `Empate: Professor: ${countPf} pontos | Dev: ${countDev} pontos`;
    } else if (countPf >= 7 && countPf > countDev) {
        res.textContent = `Escolha vencedora (Professor): ${countPf} pontos (Dev: ${countDev})`;
    } else if (countDev >= 7 && countDev > countPf) {
        res.textContent = `Escolha vencedora (Dev): ${countDev} pontos (Professor: ${countPf})`;
    } else {
        res.textContent = `Equilibrio: Professor: ${countPf} pontos | Dev: ${countDev} pontos`;
    }

    const comentario = document.createElement("p");
    comentario.textContent = "Alternativa 1: +1 Professor · Alternativas 2 ou 3: +1 Dev · Última alternativa: +1 para ambos.";

    resultados.appendChild(res);
    resultados.appendChild(comentario);
    
});
