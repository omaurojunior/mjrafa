/**
 * Calcula o custo total do transporte baseado na quantidade de pessoas e dias[cite: 9].
 */
function calcularTransporte() {
    const qtdPessoas = parseInt(document.getElementById("qtdFuncionarios").value);
    const dias = parseInt(document.getElementById("diasUteis").value);
    const display = document.getElementById("resultado");
    const detalhe = document.getElementById("detalheCusto");

    if (isNaN(qtdPessoas) || isNaN(dias) || qtdPessoas <= 0 || dias <= 0) {
        display.innerText = "Dados Inválidos";
        detalhe.innerText = "Informe valores maiores que zero.";
        return;
    }

    let valorPorPessoa;

    // Tabela de preços conforme o volume de colaboradores[cite: 9]
    if (qtdPessoas <= 49) {
        valorPorPessoa = 4.50;
    } else if (qtdPessoas <= 99) {
        valorPorPessoa = 4.10;
    } else if (qtdPessoas <= 149) {
        valorPorPessoa = 3.80;
    } else {
        valorPorPessoa = 3.60;
    }

    const custoDiarioTotal = qtdPessoas * valorPorPessoa;
    const custoMensal = custoDiarioTotal * dias;

    display.innerText = custoMensal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    detalhe.innerText = `Tarifa aplicada: ${valorPorPessoa.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} por pessoa/dia`;
}

/**
 * IMPLEMENTAÇÃO DESAFIO 2: Função de Relógio[cite: 1]
 */
function atualizarDataHora() {
    // Captura a data e hora atual do sistema[cite: 1]
    const agora = new Date();

    // Formata os dados para o local Brasil[cite: 1]
    const data = agora.toLocaleDateString('pt-BR');
    const hora = agora.toLocaleTimeString('pt-BR');

    const elemento = document.getElementById("data-hora");
    if (elemento) {
        elemento.innerText = `${data} - ${hora}`;
    }
}

// Configura o relógio para atualizar a cada segundo[cite: 1]
setInterval(atualizarDataHora, 1000);
atualizarDataHora();

/**
 * Limpa os campos de entrada e a área de resultado[cite: 9].
 */
function limparCampos() {
    document.getElementById("qtdFuncionarios").value = "";
    document.getElementById("diasUteis").value = "";
    document.getElementById("resultado").innerText = "";
    document.getElementById("detalheCusto").innerText = "";
}