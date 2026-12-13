# Ideário · Projeto de Internacionalização

Site de página única do projeto acadêmico de internacionalização da Ideário Comunicação (Brasil → Portugal).

**Site publicado:** https://glavrador.github.io/ideario-internacionalizacao/

## Como abrir

O site é HTML, CSS e JavaScript puros, sem instalação.

- **Mais simples:** dê dois cliques em `index.html`.
- **Com servidor local** (recomendado para testar tudo), na pasta do projeto:

  ```
  python -m http.server 8765
  ```

  Depois abra `http://localhost:8765`.

As fontes (Fraunces e Manrope) vêm do Google Fonts. Sem internet, o site usa Georgia e Segoe UI no lugar.

## Estrutura

```
index.html            conteúdo de todas as seções (textos editáveis aqui)
assets/css/style.css  paleta, tipografia e layout
assets/js/main.js     índice com seção ativa, progresso, menu móvel, animações, PDCA e vídeos
assets/img/           logo, troféu do prêmio e foto de contato
```

## Como editar

- **Textos:** estão todos em `index.html`, em blocos comentados por seção (`01 · APRESENTAÇÃO`, `02 · SOBRE A IDEÁRIO` etc.).
- **Cores:** altere só o bloco `PALETA OFICIAL` no topo de `style.css`. Os valores vieram das variáveis CSS do site oficial `ideario.com.br`:

  | Variável no site oficial | Cor | Uso aqui |
  | --- | --- | --- |
  | `--amarelo` | `#FFC22C` | botões, selos, barra de progresso, destaques |
  | `--amarelo2` | `#FFB000` | palavras em destaque nos títulos escuros |
  | `--preto` | `#141414` | texto e fundos escuros |
  | `--preto2` | `#1E1E1E` | superfícies escuras secundárias |
  | `--branco` | `#FFFFFF` | fundo principal |
  | `--cinza` | `#666666` | texto secundário |
  | `--cinza-borda` | `#E2E2E2` | bordas e divisores |
  | `--cinza-claro` | `#F2F2F2` | fundos claros alternados |

- **Logo:** `assets/img/logo-ideario.png` é a logo oficial (versão branca, para fundo escuro), baixada de ideario.com.br e recortada.
- **Prêmio:** `assets/img/premio-camera-mundo.jpg` é o troféu do festival Camera Mundo, da imagem publicada em ideario.com.br, sobre fundo amarelo da marca.
- **Vídeos:** o bloco “Portfólio audiovisual” (seção 02) mostra os quatro vídeos que o site oficial destaca, do canal youtube.com/@ideariocom. Para trocar um vídeo, mude o código de 11 caracteres em `href`, `data-yt` e na capa (`i.ytimg.com/vi/<código>/maxresdefault.jpg`). O player só carrega quando a pessoa clica na capa.
- **Contato:** a seção `CONTATO`, no fim de `index.html`, tem a foto (`assets/img/luma.jpg`), o telefone e o e-mail.
- **Gráfico do déficit:** os valores ficam em `style="--v: 4.3;"` e `style="--v: 5.1;"` dentro da seção 03. Use apenas dados com fonte verificável.
- **Novas seções:** copie uma `<section>` existente, dê um `id` novo e adicione o link correspondente no índice (`<nav class="toc">`).

## Fontes

As referências ficam na seção “Fontes e referências” do próprio site. Os números institucionais usados (quase 20 anos, desde 2007; 19 prêmios; 20+ marcas parceiras; pequena empresa) foram confirmados pela autora.

---

Projeto acadêmico. Este site não é o site oficial da Ideário Comunicação.
