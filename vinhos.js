# 🍷 Guia de Vinhos & Espumantes

Site de estudo com conceitos, cardápio completo, harmonizações, flashcards e quiz interativo.

---

## 📁 Estrutura dos arquivos

```
vinhos/
├── index.html          ← página principal (não precisa editar)
├── css/
│   └── style.css       ← estilos visuais (não precisa editar)
├── js/
│   └── app.js          ← lógica do site (não precisa editar)
└── data/
    └── vinhos.js       ← ✏️ AQUI você edita o conteúdo
```

---

## ✏️ Como atualizar o conteúdo

**Todo o conteúdo fica em `data/vinhos.js`.** Abra esse arquivo em qualquer editor de texto (até o Bloco de Notas) e edite as listas.

### Adicionar um espumante novo

Localize o array `ESPUMANTES` e copie e cole um bloco `{ }` existente:

```js
{
  nome: "Nome do Espumante",
  origem: "País · Tipo",
  tipo: "padrao",          // padrao | rose | prosecco | sem-alcool | champagne
  estilo: "Brut",          // Brut | Demi-Sec | Rosé Brut | Sem Álcool
  perfil: ["frutado", "leve", "cítrico"],
  harmoniza: ["frutos do mar", "saladas"],
  nota: "Observação opcional."
},
```

### Adicionar um vinho novo

Localize `VINHOS` e adicione:

```js
{
  nome: "Nome do Vinho",
  origem: "País · Tamanho · Cor",
  tipo: "tinto",           // tinto | branco | leve | espumante
  uva: "Merlot",
  perfil: ["macio", "frutado"],
  harmoniza: ["carnes", "massas"],
  nota: ""
},
```

### Adicionar um flashcard

Localize `FLASHCARDS` e adicione:

```js
{ frente: "Termo", verso: "Definição completa aqui." },
```

### Adicionar uma pergunta ao quiz

Localize `QUIZ` e adicione (o `ans` é o índice da resposta correta, começando em 0):

```js
{
  q: "Qual é a pergunta?",
  opts: ["Opção A", "Opção B", "Opção C", "Opção D"],
  ans: 1   // índice da resposta certa (0 = A, 1 = B, 2 = C, 3 = D)
},
```

---

## 🚀 Publicar no GitHub Pages

1. Crie uma conta em [github.com](https://github.com)
2. Clique em **New repository** → nomeie (ex: `guia-vinhos`) → **Create**
3. Clique em **Add file → Upload files** e arraste a pasta inteira `vinhos/`
4. Vá em **Settings → Pages → Branch: main → Save**
5. Aguarde ~1 minuto e o site estará em:
   `https://seu-usuario.github.io/guia-vinhos/`

### Atualizar o site depois

1. Edite o arquivo `data/vinhos.js` no seu computador
2. No GitHub, abra o arquivo → clique no lápis ✏️ → cole o conteúdo novo → **Commit**
3. O site atualiza automaticamente em ~1 minuto

---

## 🎨 Seções do site

| # | Seção | O que tem |
|---|-------|-----------|
| 01 | Conceitos | Cards explicativos dos termos |
| 02 | Espumantes | Todos os espumantes do cardápio |
| 03 | Vinhos | Brancos e tintos ½ e ¼ garrafa |
| 04 | Rosés | Todos os rosés |
| 05 | Harmonização | Tabela bebida × comida |
| 06 | Uvas & Países | Tabelas de referência |
| 07 | Flashcards | Clique para virar e ver a resposta |
| 08 | Quiz | 10 perguntas com placar |
