// Pequena cópia da lógica do app para /docs
document.addEventListener('DOMContentLoaded', () => {
  // quiz mínimo — mantido simples
  const qLabel = document.getElementById('q-label');
  const qText = document.getElementById('question-text');
  if (qLabel) qLabel.textContent = 'PERGUNTA 1 / 1';
  if (qText) qText.textContent = 'Este é um pequeno teste de publicação.';
});
