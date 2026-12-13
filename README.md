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
assets/js/main.js     índice com seção ativa, progresso, menu móvel, animações e PDCA
assets/img/           coloque aqui a logo e as fotos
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
- **Imagens:** procure no `index.html` os blocos `[INSERIR IMAGEM DE PRODUÇÃO AUDIOVISUAL]`, `[INSERIR FOTOGRAFIA INSTITUCIONAL]` e `[INSERIR REGISTRO DO PRÊMIO]`. Troque cada `<figure class="placeholder">…</figure>` por uma imagem, por exemplo:

  ```html
  <img src="assets/img/patua-premio.jpg" alt="Registro do prêmio do curta Patuá no festival Camera Mundo">
  ```

- **Gráfico do déficit:** os valores ficam em `style="--v: 4.3;"` e `style="--v: 5.1;"` dentro da seção 03. Use apenas dados com fonte verificável.
- **Novas seções:** copie uma `<section>` existente, dê um `id` novo e adicione o link correspondente no índice (`<nav class="toc">`).

## O que ainda precisa de validação

Também listado na seção “Notas de validação e fontes” do próprio site.

1. **“20 anos de trajetória”:** a empresa atua desde 2007, então completa 19 anos em 2026 e 20 em 2027.
2. **Número de prêmios:** o site oficial mostra “19+” no contador e fala em 19 prêmios no texto.
3. **Porte:** o número de funcionários não é divulgado.
4. **Hipóteses do plano:** competitividade de custos e foco em Lisboa e Porto.

Conferidos: o déficit em serviços de US$ 4,3 bi (out/2025) e US$ 5,1 bi (out/2026), na Nota para a Imprensa do Banco Central de 26/11/2026; “+20” marcas parceiras e o prêmio Camera Mundo (Roterdã, curta *Patuá*), no site oficial.

---

Projeto acadêmico. Este site não é o site oficial da Ideário Comunicação.
