const API_URL = "http://localhost:8080/api";

// --- 1. Cálculo de Valor Futuro (VF) ---
async function calcularVF() {
    const dados = {
        valorInicial: parseFloat(document.getElementById("vf-inicial").value) || 0,
        taxaMensal: parseFloat(document.getElementById("vf-taxa").value) || 0,
        prazoMeses: parseFloat(document.getElementById("vf-prazo").value) || 0,
        aporteMensal: parseFloat(document.getElementById("vf-aporte").value) || 0
    };

    try {
        const response = await fetch(`${API_URL}/vf`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await response.json();
        
        document.getElementById("vf-formula").innerText = "Fórmula: VF = P*(1+i)^n + A*[((1+i)^n - 1)/i]";
        document.getElementById("vf-resultado").innerText = `R$ ${resultado.valorFuture ? resultado.valorFuture.toFixed(2) : resultado.valorFuturo.toFixed(2)}`;
    } catch (error) {
        console.error("Erro ao calcular VF:", error);
    }
}

// --- 2. Cálculo de Valor Presente (VP) ---
async function calcularVP() {
    const dados = {
        parcela: parseFloat(document.getElementById("vp-parcela").value) || 0,
        taxaMensal: parseFloat(document.getElementById("vp-taxa").value) || 0,
        prazoMeses: parseFloat(document.getElementById("vp-prazo").value) || 0
    };

    try {
        const response = await fetch(`${API_URL}/vp`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await response.json();
        
        document.getElementById("vp-formula").innerText = "Fórmula: VP = PMT * [(1 - (1+i)^-n) / i]";
        document.getElementById("vp-resultado").innerText = `R$ ${resultado.valorPresente.toFixed(2)}`;
    } catch (error) {
        console.error("Erro ao calcular VP:", error);
    }
}

// --- 3. Estimativa de Imóvel via "IA" ---
async function estimarImovel() {
    const dados = {
        area: parseFloat(document.getElementById("imovel-area").value) || 0,
        regiao: document.getElementById("imovel-regiao").value || ""
    };

    try {
        const response = await fetch(`${API_URL}/estimativa-imovel`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await response.json();
        
        document.getElementById("imovel-msg").innerText = resultado.mensagem;
        document.getElementById("imovel-resultado").innerText = `R$ ${resultado.valorEstimado.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
    } catch (error) {
        console.error("Erro ao estimar imóvel:", error);
    }
}

// --- 4. Realizar Resgate ---
async function realizarResgate() {
    const dados = {
        valor: parseFloat(document.getElementById("resgate-valor").value) || 0
    };

    try {
        const response = await fetch(`${API_URL}/resgate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });
        const resultado = await response.json();
        const msgElement = document.getElementById("resgate-msg");
        
        if (resultado.erro) {
            msgElement.style.color = "#ef4444";
            msgElement.innerText = resultado.erro;
        } else {
            msgElement.style.color = "#10b981";
            msgElement.innerText = `${resultado.mensagem}. Saldo Atual: R$ ${resultado.novoSaldo.toFixed(2)}`;
            document.getElementById("resgate-valor").value = "";
            carregarExtrato(); 
        }
    } catch (error) {
        console.error("Erro ao resgatar:", error);
    }
}

// --- 5. Carregar Extrato de Resgates ---
async function carregarExtrato() {
    try {
        const response = await fetch(`${API_URL}/extrato`);
        const extrato = await response.json();
        const lista = document.getElementById("lista-extrato");
        lista.innerHTML = "";
        
        if (extrato.length === 0) {
            lista.innerHTML = "<li style='justify-content: center; color: #9ca3af; border-style: dashed;'>Nenhum resgate realizado no período.</li>";
            return;
        }

        extrato.forEach(item => {
            const li = document.createElement("li");
            const dataAmigavel = new Date(item.data).toLocaleString('pt-BR');
            const valorAmigavel = item.valor.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
            
            li.innerHTML = `
                <span style="color: #ef4444; font-weight: 600;">- ${valorAmigavel}</span> 
                <span style="font-size: 13px; color: #9ca3af;">${dataAmigavel}</span>
            `;
            lista.appendChild(li);
        });
    } catch (error) {
        console.error("Erro ao carregar extrato:", error);
    }
}