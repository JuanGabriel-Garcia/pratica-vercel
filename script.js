const display = document.getElementById('contador-display');
const subtrairBtn = document.getElementById('subtrair');
const adicionarBtn = document.getElementById('adicionar');

let contador = 0;

function atualizarDisplay() {
    display.textContent = contador;
}

adicionarBtn.addEventListener('click', () => {
    contador++;
    atualizarDisplay();
});

subtrairBtn.addEventListener('click', () => {
    contador--;
    atualizarDisplay();
});

atualizarDisplay();
