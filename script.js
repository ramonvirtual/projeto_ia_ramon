// script.js

window.addEventListener("DOMContentLoaded", function () {
    alert("Bem-vindo ao site sobre Inteligência Artificial! - RSC");
});

// Exibir data e hora atual no rodapé
function atualizarDataHora() {
    const agora = new Date();
    const dataHoraFormatada = agora.toLocaleString('pt-BR', {
        dateStyle: 'full',
        timeStyle: 'short'
    });
    document.getElementById('dataHora').textContent = `Data e hora atual: ${dataHoraFormatada}`;
}

// Atualiza ao carregar e a cada 60 segundos
window.addEventListener('DOMContentLoaded', atualizarDataHora);
setInterval(atualizarDataHora, 60000);
