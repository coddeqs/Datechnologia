---
name: datechnologia
description: Desenvolvimento de sites, aplicativos e sistemas sob medida, documentado como um datasheet de componente.
colors:
  sinal: "#00f5ff"
  sinal-claro: "#7ffaff"
  sinal-fundo: "#003b40"
  violeta: "#a855f7"
  pino1: "#ff6b1a"
  base: "#0a0e14"
  folha: "#0f141c"
  folha-alta: "#151c27"
  cota: "#1e2733"
  cota-forte: "#2c3847"
  texto: "#e6edf3"
  texto-suave: "#93a1b3"
  texto-fraco: "#8592a3"
typography:
  display:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 6vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
  numeral:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "6rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  modulo: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  secao: "112px"
components:
  botao-sinal:
    backgroundColor: "{colors.sinal}"
    textColor: "{colors.base}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "56px"
  botao-sinal-hover:
    backgroundColor: "{colors.sinal-claro}"
  botao-linha:
    backgroundColor: "transparent"
    textColor: "{colors.texto}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "56px"
  botao-linha-hover:
    textColor: "{colors.sinal}"
  folha:
    backgroundColor: "{colors.folha}"
    rounded: "{rounded.none}"
    padding: "32px"
  rotulo-pino:
    backgroundColor: "{colors.base}"
    textColor: "{colors.texto-fraco}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  rotulo-pino-ativo:
    backgroundColor: "{colors.sinal-fundo}"
    textColor: "{colors.sinal}"
  nav-link:
    textColor: "{colors.texto-suave}"
    height: "64px"
    padding: "0 16px"
  nav-link-ativo:
    textColor: "{colors.texto}"
---

# Design System: datechnologia

## Overview

**Creative North Star: "Datasheet de Componente"**

A datechnologia se apresenta como um componente de engenharia documentado: um chip com pinagem, parâmetros e curva característica. A página é uma folha técnica sobre fundo grafite, riscada por uma grade fina de 8px com linha mestra a cada 64px. Cada serviço é um pino; o estimador é a tabela de parâmetros; o WhatsApp é o pino de saída. A leitura é a de quem consulta uma ficha: título grande, especificação em tabela, números em mono.

O sinal é traço fino e ponto aceso, nunca brilho difuso. O ciano marca o que está ativo ou o que conduz à ação; o violeta, herdado do raio do logo, é o segundo sinal e aparece em rótulos de aplicação; o laranja existe apenas como a marca do pino 1 no corpo do chip. Tudo é retilíneo, de canto vivo, construído no módulo de 8px. A densidade é a de um documento técnico legível por leigos: generosa nas margens, precisa nos detalhes.

A recusa explícita é o template tech escuro com partículas, vidro, gradientes luminosos e cards idênticos. O mundo anterior ("Endereço de Superquadra", concreto e placas esmaltadas) foi descartado e não vale como referência.

**Key Characteristics:**
- Fundo grafite com grade técnica de 8px/64px em todo o corpo.
- Canto vivo em tudo (0px); bordas de 1px em tons de cota.
- Cantoneiras de registro ciano nos cantos opostos de cada folha.
- Geist Sans para texto, Geist Mono com algarismos tabulares para pinos, códigos e números.
- O chip SVG com trilhas e pulso de sinal é a assinatura recorrente (hero, serviços, carregamento).

## Colors

Um grafite quase preto, frio, com um único sinal ciano saturado e dois acentos de uso medido.

### Primary
- **Ciano de Sinal** (#00f5ff): sinal ativo. Botão de ação principal (WhatsApp), trilha ativa do chip, pulso de sinal, sublinhado do link de navegação atual, cantoneiras de folha, foco, seleção de texto, numerais do estimador.
- **Ciano Aceso** (#7ffaff): só o hover do botão de sinal.
- **Ciano Fundo** (#003b40): preenchimento do rótulo de pino ativo e texto miúdo sobre o botão de saída.

### Secondary
- **Violeta do Raio** (#a855f7): segundo sinal, vindo do logo. Rótulos mono de "Aplicações" nas folhas de serviço. Nunca em superfície grande.

### Tertiary
- **Laranja Pino 1** (#ff6b1a): exclusivamente o ponto de orientação do pino 1 no corpo do chip.

### Neutral
- **Grafite Base** (#0a0e14): fundo da página, cor do texto sobre ciano.
- **Folha** (#0f141c): superfície de folhas (serviços, resultado do estimador) e corpo do chip.
- **Folha Alta** (#151c27): superfície elevada um tom acima da folha.
- **Cota** (#1e2733): linhas da grade, divisórias de tabela, bordas de seção.
- **Cota Forte** (#2c3847): bordas de botão de linha, trilhas inativas, pernas do encapsulamento, barra de rolagem.
- **Texto** (#e6edf3): títulos e texto principal.
- **Texto Suave** (#93a1b3): parágrafos secundários e legendas.
- **Texto Fraco** (#8592a3): rótulos de pino inativos e metadados mono.

### Named Rules
**The Sinal Único Rule.** O ciano significa "ativo" ou "ação". Se algo está em ciano e não está ativo nem leva a uma ação, está errado.

**The Pino 1 Rule.** O laranja aparece uma vez por chip, como marca de orientação. Não é cor de destaque, botão ou texto.

## Typography

**Display Font:** Geist Sans (com system-ui)
**Body Font:** Geist Sans (com system-ui)
**Label/Mono Font:** Geist Mono (com ui-monospace), sempre com algarismos tabulares

**Character:** Uma grotesca técnica em peso extrabold e tracking negativo para os títulos, contra uma mono neutra que carrega tudo o que é código, pino ou medida.

### Hierarchy
- **Display** (800, 2.75rem → 4.5rem, 0.98, -0.04em): o título do hero, único por página.
- **Headline** (800, 2.25rem → 3rem, -0.035em): títulos de seção, sempre com régua de cota correndo até a margem.
- **Title** (800, 1.5rem → 1.75rem, -0.02em): nome do serviço dentro da folha.
- **Body** (400, 1.125rem, 1.625): parágrafos, limitados a 52–60ch; texto de tabela em 15px.
- **Label** (Geist Mono 400, 13px): "PINO 01", disponibilidade, telefone, legendas de parâmetro. Em caixa alta quando é código de pino.
- **Numeral** (Geist Mono 500, 4.5rem → 6rem, -0.04em): o prazo estimado, em ciano.

### Named Rules
**The Mono Mede Rule.** Número, código, pino e unidade vão em Geist Mono tabular. Frase vai em Geist Sans. Nunca o contrário.

## Layout

Contêiner de até 1280px (max-w-7xl) com gutter de 16px no celular, 24px no tablet e 32px no desktop. Grade de 12 colunas no desktop: o hero divide 6/6 (texto à esquerda, chip à direita); serviços e estimador dividem 5/7 ou 7/5, com a coluna menor fixa (sticky) enquanto a outra rola. Seções separadas por uma borda de cota de 1px e respiro vertical de 80px (celular) a 112px (desktop). Todo espaçamento cai no módulo de 8px (com meios-módulos de 4px em ajustes finos). No celular o diagrama do chip dá lugar a uma grade 2×2 de rótulos de pino.

**The Módulo Rule.** Medidas em múltiplos de 8px; a grade do fundo é o gabarito visível dessa regra.

## Elevation & Depth

Sistema plano. Não há sombras. A profundidade vem de tom (base → folha → folha alta), de bordas de cota de 1px e das cantoneiras de registro. A única translucidez é a barra de navegação fixa (base a 90%).

**The Sem Brilho Rule.** Nenhum glow, nenhuma sombra difusa, nenhum vidro decorativo. Sinal é traço e ponto.

## Shapes

Canto vivo (0px) em botões, folhas, rótulos, ícones encaixados e no próprio chip. Bordas de 1px; trilhas de 1.5px inativas e 2px ativas, com degraus a 45°. A folha leva duas cantoneiras ciano de 12px em L, no canto superior esquerdo e no inferior direito. Títulos de seção terminam numa régua de 1px que se esvai até a margem. Marcadores são quadrados (2px a 8px), nunca círculos, exceto o pulso de sinal e a marca do pino 1.

## Components

### Buttons
- **Shape:** canto vivo (0px), altura de 40px (nav), 44px (folhas) ou 56px (hero e estimador).
- **Primary (botão de sinal):** fundo ciano, texto grafite, peso 600, ícone à esquerda com 10px de intervalo.
- **Hover / Focus:** hover clareia para o ciano aceso em 150ms; active desce 1px; foco é contorno ciano de 2px com 3px de afastamento.
- **Secondary (botão de linha):** transparente, borda de 1px cota forte, texto claro peso 500; no hover borda e texto viram ciano.

### Cards / Containers (Folha)
- **Corner Style:** 0px, com cantoneiras ciano de 12px em cantos opostos.
- **Background:** folha (#0f141c), borda de 1px cota; a folha ativa no scroll passa a cota forte.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Internal Padding:** 24px no celular, 32px no desktop.
- **Conteúdo:** especificação em tabela com divisórias de cota e marcador "+" mono ciano.

### Navigation
Barra fixa de 64px, base a 90% com borda inferior de cota. Logo mais "da" + "technologia" em mono, com a segunda parte em ciano. Links em 15px peso 500, texto suave; o ativo fica claro e ganha um sublinhado ciano de 2px que se expande da esquerda para a direita (200ms). No celular, menu em lista com divisórias de cota e botão de sinal na largura toda.

### Diagrama do Chip (assinatura)
SVG de 560×440 no módulo de 8px: corpo de 176px com hachura a 45°, oito pernas por lado, ponto laranja do pino 1, logo no centro e a legenda mono "DTX · BSB/DF". Quatro trilhas levam a rótulos de pino (152×40, "PINO 0N" em mono mais o nome do serviço); a trilha de saída desce até o rótulo ciano sólido "SAÍDA / WhatsApp →". Na carga as trilhas se desenham (600ms, escalonadas em 80ms, curva de sinal); depois, um ponto ciano percorre cada trilha em laço. Hover ou foco num pino acende sua trilha e escurece os pulsos das outras. Em Serviços, o mesmo chip fica fixo ao lado e acende o pino da folha que está no centro da tela. Com movimento reduzido, não há desenho nem pulso.

## Do's and Don'ts

### Do:
- **Do** usar o ciano (#00f5ff) só para estado ativo e para a ação principal, com texto grafite (#0a0e14) sobre ele.
- **Do** manter canto vivo (0px) e bordas de 1px em cota (#1e2733) ou cota forte (#2c3847).
- **Do** pôr números, pinos e códigos em Geist Mono com algarismos tabulares.
- **Do** construir medidas no módulo de 8px e deixar a grade do fundo à vista.
- **Do** apresentar especificação como tabela com divisórias, como num datasheet.
- **Do** respeitar prefers-reduced-motion: sem desenho de trilha, sem pulso, transições a 0.01ms.

### Don't:
- **Don't** usar brilho difuso, sombras, glow ou vidro decorativo; sinal é traço fino e ponto aceso.
- **Don't** usar partículas, gradientes luminosos ou fileiras de cards idênticos do template tech escuro.
- **Don't** arredondar cantos.
- **Don't** usar o laranja (#ff6b1a) fora da marca de pino 1.
- **Don't** usar o violeta (#a855f7) em superfícies ou botões; ele é rótulo, não preenchimento.
- **Don't** retomar concreto, placas esmaltadas ou qualquer elemento do mundo "Endereço de Superquadra".
