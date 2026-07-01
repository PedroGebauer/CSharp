const API_URL = "http://localhost:8080/api"; // URL do seu Spring Boot

// --- 1. Integração com Backend (VF) ---
async function calcularVF() {
    const dados = {
        valorInicial: parseFloat(document.getElementById("vf-inicial").value),
        taxaMensal: parseFloat(document.getElementById("vf-taxa").value),
        prazoMeses: parseFloat(document.getElementById("vf-prazo").value),
        aporteMensal: parseFloat(document.getElementById("vf-aporte").value)
    };

    try {
        const response = await fetch(`${API_URL}/vf`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await response.json();
        document.getElementById("vf-formula").innerText = resultado.formula;
        document.getElementById("vf-resultado").innerText =
            `Valor Futuro: R$ ${resultado.valorFuturo.toFixed(2)}`;
    } catch (error) {
        console.error("Erro ao calcular VF:", error);
    }
}

// --- 2. Integração com Backend (VP) ---
async function calcularVP() {
    const dados = {
        parcela: parseFloat(document.getElementById("vp-parcela").value),
        taxaMensal: parseFloat(document.getElementById("vp-taxa").value),
        prazoMeses: parseFloat(document.getElementById("vp-prazo").value)
    };

    try {
        const response = await fetch(`${API_URL}/vp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await response.json();
        document.getElementById("vp-formula").innerText = resultado.formula;
        document.getElementById("vp-resultado").innerText =
            `Valor Presente: R$ ${resultado.valorPresente.toFixed(2)}`;
    } catch (error) {
        console.error("Erro ao calcular VP:", error);
    }
}

// --- 2. Catálogo de Pessoas (CRUD Local em Memória) ---
let pessoas = [];

function renderizarPessoas() {
    const lista = document.getElementById("lista-pessoas");
    lista.innerHTML = "";
    pessoas.forEach((pessoa, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${pessoa.nome} 
            <button class="btn-delete" onclick="deletarPessoa(${index})">Remover</button>
        `;
        lista.appendChild(li);
    });
}

function adicionarPessoa() {
    const input = document.getElementById("pessoa-nome");
    if (input.value.trim() !== "") {
        pessoas.push({ nome: input.value });
        input.value = "";
        renderizarPessoas();
    }
}

function deletarPessoa(index) {
    pessoas.splice(index, 1);
    renderizarPessoas();
}
