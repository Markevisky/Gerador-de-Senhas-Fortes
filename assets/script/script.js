document.getElementById("tamanho-senha").addEventListener("input", function () {
document.getElementById("valor-tamanho").textContent = this.value;
});

// Atualiza o valor exibido conforme o range é alterado
document.addEventListener("DOMContentLoaded", function () {
    const rangeInput = document.getElementById("tamanho-senha");
    const valorTamanho = document.getElementById("valor-tamanho");

    // Atualiza o valor inicial
    valorTamanho.textContent = rangeInput.value;

    // Atualiza dinamicamente ao mover o range
    rangeInput.addEventListener("input", function () {
        valorTamanho.textContent = rangeInput.value;
    });
});

const toggleButton = document.getElementById('toggle-theme');
const configurador = document.getElementById('configurador-senha');

toggleButton.addEventListener('click', () => {
  // Alterna o tema do body
  document.body.classList.toggle('dark-mode');

  // Alterna o gradiente da div configurador-senha
  if (configurador.classList.contains('light-mode')) {
    configurador.classList.replace('light-mode', 'dark-mode');
  } else {
    configurador.classList.replace('dark-mode', 'light-mode');
  }
});    

function gerarSenha() {
    const tamanho = parseInt(document.getElementById("tamanho-senha").value);
    const incluirMaiusculas = document.getElementById("maiusculas").checked;
    const incluirMinusculas = document.getElementById("minusculas").checked;
    const incluirNumeros = document.getElementById("numeros").checked;
    const incluirSimbolos = document.getElementById("simbolos").checked;

    let caracteres = "";

    if (incluirMaiusculas) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (incluirMinusculas) caracteres += "abcdefghijklmnopqrstuvwxyz";
    if (incluirNumeros) caracteres += "0123456789";
    if (incluirSimbolos) caracteres += "!@#$%¨&*()_+=-[~];/?:}^{`.,<>";

    if (caracteres.length === 0) {
        alert("Selecione pelo menos um tipo de caractere.");
        return;
    }

    let senha = "";
    for (let i = 0; i < tamanho; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        senha += caracteres.charAt(indice);
    }

    document.getElementById("senha-gerada").value = senha;
}

function copiarSenha() {
    const campo = document.getElementById("senha-gerada");
    campo.select();
    document.execCommand("copy");
    alert("Senha copiada!");
}