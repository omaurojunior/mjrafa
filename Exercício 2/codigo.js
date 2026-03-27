/**
 * Calcula o aumento salarial com base nas faixas definidas no exercício[cite: 6].
 */
function calcularAumento() {
    const salario = parseFloat(document.getElementById("salarioAtual").value);
    const display = document.getElementById("resultado");
    const detalhe = document.getElementById("detalheAumento");

    if (isNaN(salario) || salario <= 0) {
        display.innerText = "Valor Inválido";
        detalhe.innerText = "";
        return;
    }

    let percentual;

    // Lógica de faixas salariais[cite: 6]
    if (salario <= 1200) {
        percentual = 16;
    } else if (salario <= 2100) {
        percentual = 13;
    } else if (salario <= 3000) {
        percentual = 10;
    } else {
        percentual = 5;
    }

    const valorAumento = salario * (percentual / 100);
    const novoSalario = salario + valorAumento;

    display.innerText = novoSalario.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    detalhe.innerText = `Aumento aplicado: ${percentual}% (+ ${valorAumento.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })})`;
}

/**
 * IMPLEMENTAÇÃO DESAFIO 2: Relógio em tempo real[cite: 1]
 */
function atualizarDataHora() {
    const agora = new Date(); // Objeto Date que captura os dados do sistema[cite: 1]
    
    // Formatação amigável para o usuário brasileiro[cite: 1]
    const data = agora.toLocaleDateString('pt-BR');
    const hora = agora.toLocaleTimeString('pt-BR');

    const elemento = document.getElementById("data-hora");
    if (elemento) {
        elemento.innerText = `${data} - ${hora}`;
    }
}

// Atualiza o relógio a cada segundo[cite: 1]
setInterval(atualizarDataHora, 1000);
atualizarDataHora();

/**
 * Reseta os campos da tela[cite: 6].
 */
function limparCampos() {
    document.getElementById("salarioAtual").value = "";
    document.getElementById("resultado").innerText = "";
    document.getElementById("detalheAumento").innerText = "";
}