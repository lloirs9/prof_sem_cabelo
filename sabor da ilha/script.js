// --- 1. CÁLCULO DO PEDIDO (CRITÉRIO C2 E C5) ---

// Formata um número para o padrão brasileiro (ex: 54 -> "R$ 54,00")
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Seleciona todos os inputs numéricos da seção de pedido
const inputsQuantidade = document.querySelectorAll(".item-pedido input");

function calcularPedido() {
  let subtotal = 0;

  inputsQuantidade.forEach((input) => {
    // Converte o valor digitado para número; se estiver vazio ou inválido, assume 0 (evita NaN)
    let quantidade = parseInt(input.value, 10);
    if (isNaN(quantidade) || quantidade < 0) {
      quantidade = 0;
    }

    // Lê o preço unitário guardado no atributo data-preco do HTML
    const precoUnitario = parseFloat(input.dataset.preco);

    // Soma ao subtotal
    subtotal += quantidade * precoUnitario;
  });

  // Regra de desconto: 10% SOMENTE se o subtotal for estritamente maior que R$ 50,00
  let desconto = 0;
  if (subtotal > 50) {
    desconto = subtotal * 0.10;
  }

  const total = subtotal - desconto;

  // Atualiza os valores na tela
  document.getElementById("valor-subtotal").textContent = formatarMoeda(subtotal);
  document.getElementById("valor-desconto").textContent = formatarMoeda(desconto);
  document.getElementById("valor-total").textContent = formatarMoeda(total);
}

// Executa o cálculo sempre que o usuário alterar qualquer quantidade
inputsQuantidade.forEach((input) => {
  input.addEventListener("input", calcularPedido);
});

// --- 2. VALIDAÇÃO DO FORMULÁRIO DE ORÇAMENTO (CRITÉRIO C3 E D4) ---

const formOrcamento = document.getElementById("form-orcamento");
const feedbackForm = document.getElementById("feedback-form");

formOrcamento.addEventListener("submit", function (evento) {
  evento.preventDefault(); // Impede o envio padrão da página

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const dataEvento = document.getElementById("data-evento").value.trim();

  // Verifica se nome, e-mail ou data estão vazios (C3)
  if (nome === "" || email === "" || dataEvento === "") {
    feedbackForm.textContent = "Por favor, preencha Nome, E-mail e Data do evento.";
    feedbackForm.className = "feedback erro";
    return;
  }

  // Valida formato básico de e-mail (ex: bloqueia "joao.com") (D4)
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    feedbackForm.textContent = "Por favor, informe um e-mail válido (ex: nome@dominio.com).";
    feedbackForm.className = "feedback erro";
    return;
  }

  // Sucesso
  feedbackForm.textContent = `Obrigado, ${nome}! Sua solicitação de orçamento para ${dataEvento} foi enviada.`;
  feedbackForm.className = "feedback sucesso";
  formOrcamento.reset();
});