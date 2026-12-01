const form = document.getElementById("form-avaliacao");
const resultados = document.getElementById("descricao-resultados");

const selectIds = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9"];

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let countPf = 0;
    let countDev = 0;

    for (let i = 0; i < selectIds.length; i++) {
        
        //Para acessar o valor do elemento DOM, 
        //precisamos primeiro obter o elemento 
        //usando document.getElementById e 
        //depois acessar sua propriedade value.
        //Outra opção de loop for seria:
        //for (const id of selectIds)  
        //{const valor = Number(document.getElementById(id).value);}
        
        const valor = Number(document.getElementById(selectIds[i]).value);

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

    resultados.appendChild(res);
});