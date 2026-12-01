const q1 = document.getElementById("q1");
const q2 = document.getElementById("q2");
const q3 = document.getElementById("q3");
const q4 = document.getElementById("q4");
const q5 = document.getElementById("q5");
const q6 = document.getElementById("q6");
const q7 = document.getElementById("q7");
const q8 = document.getElementById("q8");
const q9 = document.getElementById("q9");
const resultados = document.getElementById("descricao-resultados");
const btn_calcular = document.getElementById("btn");

q1.addEventListener("change", registraRespostaQ1);
q2.addEventListener("change", registraRespostaQ2);
q3.addEventListener("change", registraRespostaQ3);
q4.addEventListener("change", registraRespostaQ4);
q5.addEventListener("change", registraRespostaQ5);
q6.addEventListener("change", registraRespostaQ6);
q7.addEventListener("change", registraRespostaQ7);
q8.addEventListener("change", registraRespostaQ8);
q9.addEventListener("change", registraRespostaQ9);
btn_calcular.addEventListener("click", calcular);

let countPf = 0;
let countDev = 0;

function registraRespostaQ1() {
    // alert("q1");
    const valor = Number(q1.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ2() {
    //alert("q2");
    const valor = Number(q2.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ3() {
    //alert("q3");
    const valor = Number(q3.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ4() {
    //alert("q4");
    const valor = Number(q4.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ5() {
    //alert("q5");
    const valor = Number(q5.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ6() {
    //alert("q6");
    const valor = Number(q6.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ7() {
    //alert("q7");
    const valor = Number(q7.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ8() {
    //alert("q8");
    const valor = Number(q8.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function registraRespostaQ9() {
    //alert("q9");
    const valor = Number(q9.value);

    if (valor == 2) {
        countPf++;
    } else if (valor == 3) {
        countPf++;
    } else {
        countDev++;
    }
}

function calcular(event) {
    event.preventDefault();

    let res = "";

    if (countPf >= 7) {
        res = document.createElement("p");
        res.textContent = "Escolha vencedora professor: " + countPf + " pontos";
        resultados.appendChild(res);
    } else if (countDev >= 7) {
        res = document.createElement("p");
        res.textContent = "Escolha vencedora Dev: " + countDev + " pontos";
        resultados.appendChild(res);
    } else {
        res = document.createElement("p");
        res.textContent =
            "Equilibrio: Professor: " + countPf + " pontos" + " Dev: " + countDev + " pontos";
        resultados.appendChild(res);
    }
}