// ── NAV ACTIVE ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ── QUIZ ──
const questions = [
  { q: "O que significa 'Brut' em um espumante?", opts: ["Muito doce", "Seco, com pouco açúcar residual", "Sem álcool", "Produzido na França"], ans: 1 },
  { q: "Qual espumante só pode receber esse nome se produzido na região homônima da França?", opts: ["Prosecco", "Cava", "Champagne", "Chandon"], ans: 2 },
  { q: "A uva Glera é a base de qual espumante?", opts: ["Champagne", "Cava", "Espumante brasileiro", "Prosecco"], ans: 3 },
  { q: "Qual vinho harmoniza melhor com carnes vermelhas e churrasco?", opts: ["Chardonnay", "Pinot Noir", "Cabernet Sauvignon", "Prosecco Brut"], ans: 2 },
  { q: "O Miolo Reserva Merlot é descrito como:", opts: ["Forte, com taninos marcantes", "Macio, frutas vermelhas, taninos suaves", "Floral e muito seco", "Com notas de pão tostado"], ans: 1 },
  { q: "Qual estilo de espumante é mais indicado para sobremesas?", opts: ["Brut", "Extra Brut", "Demi-Sec", "Nature"], ans: 2 },
  { q: "O Prosecco Sperone Brut é muito usado em qual drink famoso?", opts: ["Mojito", "Aperol Spritz", "Margarita", "Caipirinha"], ans: 1 },
  { q: "O Chandon Passion Ice Rosé é classificado como:", opts: ["Brut", "Extra Brut", "Demi-Sec", "Nature"], ans: 2 },
  { q: "Qual país é destacado por Champagnes sofisticados e complexos?", opts: ["Itália", "Espanha", "Brasil", "França"], ans: 3 },
  { q: "O Cono Sur Bicicleta é feito com qual uva?", opts: ["Chardonnay", "Merlot", "Pinot Noir", "Cabernet Sauvignon"], ans: 2 },
];

let current = 0, score = 0, answered = false;

function loadQuestion() {
  const q = questions[current];
  document.getElementById('q-label').textContent = `PERGUNTA ${current+1} / ${questions.length}`;
  document.getElementById('question-text').textContent = q.q;
  document.getElementById('feedback').textContent = '';
  document.getElementById('btn-next')?.style.display = 'none';
  answered = false;

  const opts = document.getElementById('options');
  if (!opts) return; // safety
  opts.innerHTML = '';
  q.opts.forEach((o, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.textContent = o;
    btn.onclick = () => answer(i, btn);
    opts.appendChild(btn);
  });
  updateScore();
}

function answer(i, btn) {
  if (answered) return;
  answered = true;
  const q = questions[current];
  const btns = document.querySelectorAll('.opt-btn');
  btns.forEach(b => b.disabled = true);
  if (i === q.ans) {
    btn.classList.add('correct');
    document.getElementById('feedback').textContent = '✓ Correto!';
    score++;
  } else {
    btn.classList.add('wrong');
    btns[q.ans].classList.add('correct');
    document.getElementById('feedback').textContent = '✗ Incorreto. A resposta correta está destacada.';
  }
  updateScore();
  const btnNext = document.getElementById('btn-next');
  if (btnNext) btnNext.style.display = current < questions.length - 1 ? 'inline-block' : 'none';
  if (current === questions.length - 1) {
    setTimeout(() => {
      document.getElementById('feedback').textContent =
        `Fim do quiz! Você acertou ${score} de ${questions.length}. ${score >= 8 ? '🍾 Excelente!' : score >= 5 ? '👍 Bom trabalho!' : '📖 Revise e tente novamente.'}`;
    }, 300);
  }
}

function nextQuestion() {
  current++;
  if (current < questions.length) loadQuestion();
}

function updateScore() {
  const el = document.getElementById('score-display');
  if (!el) return;
  el.textContent = `${score} acerto${score !== 1 ? 's' : ''}`;
}

document.addEventListener('DOMContentLoaded', () => {
  loadQuestion();
});
