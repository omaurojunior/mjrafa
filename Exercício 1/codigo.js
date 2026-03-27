/**
 * Realiza o cálculo das horas extras conforme as regras do enunciado.
 */
function calcularHorasExtras() {
    const salario = parseFloat(document.getElementById("salarioBruto").value);
    const qtdUteis = parseFloat(document.getElementById("horasUteis").value) || 0;
    const qtdFimSemana = parseFloat(document.getElementById("horasFimSemana").value) || 0;
    const display = document.getElementById("resultado");

    if (isNaN(salario) || salario <= 0) {
        display.innerText = "Informe o salário";
        display.style.color = "#dc3545";
        return;
    }

    const valorHoraComum = salario / 200;
    const totalUteis = valorHoraComum * qtdUteis;

    // Multiplicar por 1.5 aplica o acréscimo de 50% solicitado[cite: 3]
    const valorHoraExtraFimSemana = valorHoraComum * 1.5;
    const totalFimSemana = valorHoraExtraFimSemana * qtdFimSemana;

    const totalGeral = totalUteis + totalFimSemana;

    display.style.color = "#28a745";
    display.innerText = totalGeral.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/**
 * IMPLEMENTAÇÃO DESAFIO 2: Data e Hora
 */
function atualizarDataHora() {
    // Cria o objeto Date para pegar os dados do sistema
    const agora = new Date();

    // Formata data e hora para o padrão brasileiro[cite: 1]
    const data = agora.toLocaleDateString('pt-BR');
    const hora = agora.toLocaleTimeString('pt-BR');

    // Atualiza o elemento na tela
    const elemento = document.getElementById("data-hora");
    if (elemento) {
        elemento.innerText = `${data} - ${hora}`;
    }
}

// Inicia o relógio e define que ele deve atualizar a cada 1 segundo (1000ms)
setInterval(atualizarDataHora, 1000);
atualizarDataHora(); // Chama uma vez ao carregar para não esperar 1 segundo

/**
 * Limpa todos os campos e o resultado.
 */
function limparCampos() {
    document.getElementById("salarioBruto").value = "";
    document.getElementById("horasUteis").value = "";
    document.getElementById("horasFimSemana").value = "";
    document.getElementById("resultado").innerText = "";
}