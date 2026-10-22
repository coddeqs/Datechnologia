---
name: datechnologia
description: Software sob medida sinalizado como o endereçamento do Plano Piloto — concreto claro, placa esmaltada e placa verde de direção.
colors:
  concreto: "#e6e4de"
  concreto-claro: "#f1f0ec"
  concreto-escuro: "#c9c6bd"
  junta: "#b3afa4"
  grafite: "#23262d"
  grafite-suave: "#4a4d55"
  placa: "#14213d"
  placa-funda: "#0c1529"
  placa-texto: "#f4f6fa"
  placa-suave: "#b9c3d8"
  direcao: "#0b6b3a"
  direcao-funda: "#08552e"
  direcao-clara: "#d7eadf"
  ciano: "#00d8e6"
  violeta: "#9333ea"
typography:
  display:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
  body:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Overpass, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.375
  code:
    fontFamily: "Overpass Mono, ui-monospace, monospace"
    fontWeight: 700
    letterSpacing: "0.04em"
    fontFeature: "tnum"
rounded:
  sm: "6px"
  md: "10px"
  placa: "14px"
  lamina: "12px 0 0 12px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter-desktop: "32px"
  stack-placas: "10px"
  section-y: "64px"
  section-y-lg: "96px"
components:
  placa:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.placa-texto}"
    rounded: "{rounded.placa}"
  placa-verde:
    backgroundColor: "{colors.direcao}"
    textColor: "#ffffff"
    rounded: "{rounded.placa}"
  button-whatsapp:
    backgroundColor: "{colors.direcao}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  button-whatsapp-hover:
    backgroundColor: "{colors.direcao-funda}"
  opcao:
    backgroundColor: "{colors.concreto-claro}"
    textColor: "{colors.grafite}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
    height: "56px"
  opcao-ativa:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.placa-texto}"
  nav-link:
    textColor: "{colors.grafite-suave}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    typography: "{typography.label}"
  nav-link-ativo:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.placa-texto}"
  codigo-bloco:
    backgroundColor: "{colors.placa-texto}"
    textColor: "{colors.placa}"
    rounded: "{rounded.sm}"
    size: "36px"
    typography: "{typography.code}"
---

# Design System: datechnologia

## Overview

**Creative North Star: "Endereço de Superquadra"**

O site é sinalizado como o Plano Piloto de Brasília: cada serviço tem placa, bloco e seta, e ninguém se perde. O chão é concreto aparente claro, com a marca sutil das tábuas da forma de madeira (linhas horizontais a cada 64px e um grão pontilhado de 7px). Sobre esse chão estão fixadas placas esmaltadas azul-marinho, de cantos arredondados e filete branco interno, presas por parafusos e penduradas num poste metálico.

A densidade é de sinalização viária: poucas palavras, letra pesada, contraste alto e uma seta em cada caminho. A placa verde de direção é reservada para a ação — o WhatsApp — e é o único verde do sistema. O ciano e o violeta do logo vivem apenas dentro das placas, como tinta refletiva.

O movimento é o de uma chapa rígida sendo encaixada no poste: as lâminas deslizam da esquerda uma única vez, sem quique. O resto do sistema é estático.

**Key Characteristics:**
- Chão de concreto claro com textura de forma de madeira, nunca fundo escuro.
- Placa esmaltada marinho com filete branco interno como único contêiner de destaque.
- Lâmina-seta (placa com ponta de flecha recortada) para todo caminho de navegação.
- Verde de direção exclusivo para contato/WhatsApp.
- Overpass, a letra de rodovia, em pesos altos; Overpass Mono para códigos de bloco, números e telefone.

## Colors

Um chão mineral neutro, um marinho de chapa esmaltada e um verde de direção raro.

### Primary
- **Marinho de Placa** (placa): fundo de toda placa, títulos de seção sobre concreto, item ativo da navegação, opção selecionada do estimador e cor do `theme-color`.
- **Marinho Fundo** (placa-funda): hover das lâminas-seta e base das sombras projetadas.
- **Branco Esmalte** (placa-texto): texto sobre placa, filete interno e fundo das plaquinhas de código de bloco.
- **Azul Lavado** (placa-suave): texto secundário dentro das placas (o lema, o prefixo "BL").

### Secondary
- **Verde de Direção** (direcao): placa verde do WhatsApp, botão de contato da barra, anel de foco, `accent-color` e cursor de texto.
- **Verde Fundo** (direcao-funda): hover dos botões verdes e texto de destaque ("highlight") de cada serviço.
- **Verde Lavado** (direcao-clara): o número de telefone dentro da placa verde.

### Tertiary
- **Ciano Refletivo** (ciano): setas, ícones e a frase rotativa dentro das placas; fundo da seleção de texto.
- **Violeta do Logo** (violeta): reservado à marca; aparece só no logotipo.

### Neutral
- **Concreto** (concreto): chão da página e fundo das opções de contato.
- **Concreto Claro** (concreto-claro): faixas alternadas de seção (a 70% de opacidade), barra de navegação e opções do estimador.
- **Concreto Escuro** (concreto-escuro): trilho da barra de rolagem e hover dos links de navegação.
- **Junta** (junta): todas as bordas de 2px, divisórias entre blocos e sublinhado dos links de texto.
- **Grafite** (grafite): texto corrido.
- **Grafite Suave** (grafite-suave): parágrafos de apoio e links de navegação inativos.

### Named Rules
**The Placa Verde Rule.** Verde de direção só aparece onde há contato. Se não leva ao WhatsApp, a e-mail ou ao foco do teclado, não é verde.

**The Tinta Refletiva Rule.** Ciano e violeta só existem dentro de uma placa marinho. Sobre concreto eles não têm contraste nem sentido.

## Typography

**Display Font:** Overpass (com system-ui, sans-serif)
**Label/Mono Font:** Overpass Mono (com ui-monospace, monospace)

**Character:** Overpass descende da Highway Gothic das placas de rodovia; usada em 800–900 ela fala alto e curto. A Mono, com algarismos tabulares, é a voz dos endereços: letras de bloco, prazos em dias e o telefone.

### Hierarchy
- **Display** (900, 2.6rem → 4.75rem, 0.95, -0.03em): só o título do hero, dentro da placa gigante, limitado a 15ch.
- **Headline** (900, 2.25rem → 3rem, 1.02, -0.025em): títulos de seção em marinho sobre concreto.
- **Title** (800, 1.25rem–1.5rem): títulos de placa de serviço, legendas do estimador, subtítulos.
- **Body** (400, 1.125rem, 1.625): parágrafos, limitados a 48–60ch.
- **Label** (600, 15px–17px): links de navegação, textos de lâmina, opções e notas curtas.
- **Código** (Mono 500–700, +0.04em, tabular): letras de bloco A–D, "BL", números e telefone.

### Named Rules
**The Letra de Rodovia Rule.** Títulos são sempre 800 ou 900 com tracking negativo; nunca título fino.

**The Endereço Rule.** Todo código, letra de bloco, número de prazo ou telefone vai em Overpass Mono tabular.

## Layout

Contêiner central de no máximo 1280px (max-w-7xl) com gutters de 16px, 24px a partir de 640px e 32px a partir de 1024px. Em telas largas a página se organiza numa grade de 12 colunas: o hero dá 8 colunas ao poste de placas; seções de conteúdo abrem com título em 5 colunas e texto de apoio em 7. Abaixo de 1024px tudo empilha em uma coluna e as lâminas do hero passam de duas colunas para uma abaixo de 640px.

As seções são separadas por uma junta de 2px no topo e espaçamento vertical de 64px (96px a partir de 640px), alternando o fundo entre concreto e concreto claro. As placas empilhadas no poste ficam a 10–12px umas das outras. A rolagem compensa a barra fixa de 64px com `scroll-padding-top` de 5.5rem.

## Elevation & Depth

Sistema híbrido: o chão é plano e as placas são objetos físicos fixados sobre ele. A profundidade vem de três camadas na própria chapa (cor da borda, filete branco interno e uma sombra projetada difusa), não de cartões flutuando.

### Shadow Vocabulary
- **Placa** (`box-shadow: inset 0 0 0 5px #14213d, inset 0 0 0 7px rgb(244 246 250 / 0.92), 0 1px 0 rgb(255 255 255 / 0.6), 0 14px 28px -12px rgb(12 21 41 / 0.45)`): toda placa marinho; desenha o filete e assenta a chapa no concreto.
- **Placa Verde** (`box-shadow: inset 0 0 0 5px #0b6b3a, inset 0 0 0 7px rgb(255 255 255 / 0.92), 0 14px 28px -12px rgb(8 85 46 / 0.5)`): a placa de ação.
- **Lâmina** (`filter: drop-shadow(0 12px 14px rgb(12 21 41 / 0.28))`): substitui o box-shadow quando a placa é recortada em seta, para a sombra seguir a ponta.
- **Parafuso** (`box-shadow: 0 1px 1px rgb(0 0 0 / 0.35)`): os parafusos de 9px nos cantos da placa.

### Named Rules
**The Chapa Fixada Rule.** Só placas têm sombra. Opções, links e campos sobre concreto são planos, definidos por borda de junta de 2px.

## Shapes

Cantos de chapa estampada: placas com 14px de raio; lâminas-seta com 12px à esquerda e uma ponta de flecha recortada (22px) à direita, cujo filete branco acompanha a ponta; controles e opções com 10px; plaquinhas de código e links de navegação com 6px. Bordas sempre de 2px na cor junta. O poste é uma barra metálica vertical de 12px com gradiente de aço.

## Components

### Placa (sinal marinho)
Chapa esmaltada: fundo marinho, texto branco esmalte, raio de 14px, filete branco interno de 2px a 5px da borda. Usada no hero, no cabeçalho de cada serviço (com a coluna "BL A" separada por divisória branca a 15%) e no logo da barra.

### Lâmina-seta
Placa com ponta de flecha recortada, altura mínima de 64px, plaquinha de código à esquerda, texto em label 17px e seta ciano à direita. Hover: fundo vai a marinho fundo e a seta avança 4px em 150ms. Variante verde para o WhatsApp, com ícone, "WhatsApp" em 900 e telefone em Mono verde lavado.

### Buttons
- **Shape:** cantos de controle (10px).
- **Primary (WhatsApp):** verde de direção, texto branco em 700, 44px de altura, 16px de padding lateral, ícone de 20px.
- **Hover / Focus:** verde fundo em 150ms; foco com contorno verde de 3px a 3px de distância.
- **Ícone (menu móvel):** 44×44px, borda marinho de 2px, transparente.

### Opções (estimador e assuntos de contato)
- **Style:** concreto claro (ou concreto, no contato), borda de junta de 2px, raio de 10px, altura mínima de 56px, padding 12px 16px.
- **State:** selecionada vira placa marinho com ícone ciano; hover leva a borda a marinho a 50% (ou verde, nas opções de contato que abrem o WhatsApp).

### Navigation
Barra fixa de 64px em concreto claro a 95% com junta inferior de 2px. Links em label 15px, grafite suave; o ativo recebe `aria-current="location"` e vira uma pequena placa marinho (raio de 6px). No celular, um menu em lista com divisórias de junta termina num botão verde de 48px de largura total.

### Links de texto
Marinho em 600 com sublinhado de 2px em junta, deslocado 5px; o sublinhado escurece para marinho no hover.

### Tela de carregamento
Mantida por decisão do dono e redesenhada no mesmo mundo: a mesma encenação das lâminas sendo encaixadas no poste.

## Do's and Don'ts

### Do:
- **Do** colocar toda mensagem de destaque dentro de uma placa marinho com filete (raio de 14px).
- **Do** usar a lâmina-seta para todo caminho que leva a outro bloco ou ao contato.
- **Do** reservar o verde de direção (#0b6b3a) para contato e foco.
- **Do** escrever códigos, letras de bloco, prazos e telefone em Overpass Mono tabular.
- **Do** separar seções com junta de 2px e alternância concreto / concreto claro.
- **Do** animar só o encaixe das placas: deslize de 36px da esquerda, 450ms, `cubic-bezier(0.2, 0, 0, 1)`, escalonado em 70ms, uma vez, e nada sob `prefers-reduced-motion`.

### Don't:
- **Don't** usar fundo escuro de página, partículas ou o hero tech genérico; o chão é concreto claro.
- **Don't** montar grades de cartões iguais; serviços são blocos endereçados em lista.
- **Don't** usar ciano ou violeta fora de uma placa marinho.
- **Don't** dar sombra a elementos que não sejam placas.
- **Don't** usar quique ou mola nas placas: chapa de metal é rígida.
- **Don't** escrever o nome da marca com maiúscula: sempre "datechnologia".
