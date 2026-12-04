---
version: alpha
name: LojaDeRoupasUFSCar
description: Sistema interno de gestão de uma loja de roupas (caixa, catálogo, estoque e relatórios), usado por gerente e funcionários no balcão, no computador e no celular. Deve parecer claro, rápido e da loja, não um painel genérico.
colors:
  acao: "#0A4EE4"          # ação principal, link, item ativo, a etiqueta da marca
  acao-forte: "#0A1F9C"    # hover/pressionado da ação
  tinta: "#001647"         # texto principal (17,4:1 no branco)
  tinta-2: "#4D5C7E"       # texto secundário (6,7:1)
  tinta-3: "#696D8C"       # texto auxiliar e placeholder (5,0:1)
  fundo: "#FFFFFF"         # superfícies
  gelo: "#F2F6FC"          # fundo de página / faixas
  linha: "#E5E8ED"         # divisórias (decorativas)
  linha-campo: "#7A88A6"   # borda de campo de formulário (3,6:1, componente de UI)
  ok: "#8DD7D7"            # entrada / disponível (preenchimento, texto em tinta: 10,6:1)
  ok-texto: "#0E6B6B"      # entrada / disponível como texto (6,3:1)
  atencao: "#F0A028"       # estoque baixo (preenchimento, texto em tinta: 8,1:1)
  atencao-texto: "#8A5A00" # atenção como texto
  erro: "#E64E36"          # esgotado / erro / excluir em ícone, borda e preenchimento
  erro-texto: "#B8341F"    # erro como texto (5,9:1 no branco; 5,2:1 em erro-fundo)
  erro-fundo: "#FDECE9"
  ok-fundo: "#E3F5F5"      # fundo de aviso/selo ok (ok-texto: 5,6:1)
  atencao-fundo: "#FFF4DE" # fundo de selo de atenção (atencao-texto: 5,4:1)
  info: "#B7D4EC"          # aviso neutro
typography:
  display:
    fontFamily: Plus Jakarta Sans Variable
    fontSize: 2rem
    fontWeight: 700
    letterSpacing: -0.02em
  body:
    fontFamily: Plus Jakarta Sans Variable
    fontSize: 1rem
    lineHeight: 1.5
rounded:
  chip: 9999px
  campo: 8px
  painel: 16px
  botao: 9999px
spacing:
  base: 4px
  dentro: 16px
  entre-secoes: 32px
  alvo-toque: 44px
components:
  button-primary:
    backgroundColor: "{colors.acao}"
    textColor: "{colors.fundo}"
    rounded: "{rounded.botao}"
    height: 48px
---

## Overview

Back-office de uma loja de roupas: o funcionário abre o caixa, consulta estoque e catálogo; o gerente também cadastra, movimenta estoque e vê relatórios. A paleta e a fonte foram escolhidas pelo usuário a partir do site da Olist (só paleta e fonte: nada de logo, nome ou grafismos da Olist). O que dá identidade própria vem do mundo da loja: a **etiqueta pendurada** da roupa (marca) e o **cupom** do caixa (resumo do pedido e comprovante).

## Colors

Tokens em `src/index.css`. A paleta fixa (`@theme`) vira classes como `bg-acao`, `text-tinta-2`, `bg-ok-fundo`, `text-erro-texto`. Os tokens semânticos do shadcn (`background` = gelo, `card` = branco, `foreground` = tinta, `primary` = ação, `muted-foreground` = tinta-2, `input` = linha-campo, `destructive` = erro-texto, `secondary`/`accent` = azul-claro `#E8EFFC`) estão mapeados para a mesma paleta em `:root`; dentro do app, prefira os semânticos. O app é só claro por enquanto (`index.html` sem `class="dark"`); o bloco `.dark` guarda a versão noturna para um seletor futuro. Cada cor tem um papel e só um:

- **Azul ação** é a marca e a ação. Uma ação principal por tela.
- **Turquesa, âmbar e coral** são status (disponível, baixo, esgotado/erro), nunca enfeite.
- O dourado antigo (`#fbb03b`) virou o âmbar de atenção.
- Coral e âmbar puros não servem como texto sobre branco (3,8:1 e 2,2:1): use as versões `-texto`.
- Não usar cores cruas do Tailwind (`emerald-*`, `blue-*`, `purple-*`, `rose-*`, `slate-*`) nem hex soltos nas telas.

## Typography

Uma família, Plus Jakarta Sans Variable (`@fontsource-variable/plus-jakarta-sans`, embutida, funciona offline). Hierarquia por peso e tamanho: títulos de página 2rem/700, seções 1.125rem/600, corpo 1rem, apoio 0.875rem. Peso 800 só no nome da marca. Números de preço e quantidade com `tabular-nums`. Campos de formulário com 16px (evita zoom no iPhone). Sem maiúsculas espaçadas em rótulos; títulos e botões em caixa de frase.

## Layout

Alinhado à esquerda. Base de 4px; 16px dentro de blocos, 32px entre seções; linhas de tabela de 44px; alvos de toque de pelo menos 44px no celular. Sem grades de cartões repetidos para indicadores: usar uma faixa de números.

## Elevation & Depth

Superfícies planas com borda `linha`. Sombra só no que flutua (modais, listas suspensas) e na etiqueta da marca, que é um objeto pendurado.

## Shapes

Botões e selos em pílula; campos 8px; painéis e modais 16px; círculo só em avatar, furo da etiqueta e amostra de cor.

## Components

- `BrandTag` (`src/components/brand-logo.tsx`): etiqueta pendurada por um fio, balança uma vez ao abrir e de novo a cada toque, para o lado oposto ao toque (desligado com `prefers-reduced-motion`). Só no login, que corta o transbordamento (`overflow-clip`) para o giro não mexer na rolagem.
- Botão principal: pílula `bg-acao`, hover `bg-acao-forte`, foco `outline-2 outline-offset-2 outline-acao`, rótulo com verbo; carregando = spinner + texto terminando em "…".
- Campo: label visível acima, borda `linha-campo`, foco `border-acao + ring-1 ring-acao`, erro abaixo do campo em `erro-texto` ligado por `aria-describedby`, foco no primeiro campo com erro.
- Erro geral de formulário: bloco `bg-erro-fundo text-erro-texto` com `role="alert"`.
- Comuns em `src/components/common/` (usar em toda tela nova):
  - `PageHeader`: título da tela, linha de apoio e a ação principal à direita.
  - `Notice`: aviso em linha (`success` / `error` / `info`); erro com `role="alert"`.
  - `EmptyState`: vazio ou erro dentro de um painel, alinhado à esquerda, com próximo passo.
  - `LoadingState`: painel com spinner e texto terminando em "…".
  - `StatusBadge`: pílula `ok` / `atencao` / `erro` / `neutro`. Só para exceções; o estado normal fica sem selo.
  - `Field` + `fieldInputClass`: rótulo, campo de 44px, dica e erro ligado por `aria-describedby`.
- Primitivos `ui/`: `Button` em pílula (tamanhos `default` 40px, `lg` 44px, `icon` 40px); `Dialog`/`AlertDialog` com cantos de painel, sombra marinho e fundo `tinta/45` sem desfoque; `destructive` é sólido em `erro-texto`.
- Produtos: tamanho mostrado num quadro (`SizeLabel`), como a etiqueta de tamanho costurada na roupa. Filtros de categoria são rádios nativos em pílula (selecionado em `tinta`).
- A criar: faixa de números (substitui grades de cartões de indicador) e o cupom do PDV.

## Do's and Don'ts

- Do: reutilizar estes tokens e componentes em toda tela; criar o token aqui antes de usá-lo.
- Do: textos diretos, voz ativa, erro diz o que aconteceu e o que fazer; sem exclamação; sem códigos de requisito (RF01...) na interface.
- Do: acesso restrito em uma frase ("... é restrito ao gerente."), sem explicar regra de negócio. Títulos e botões em caixa de frase. Carregando termina em "…".
- Don't show: IDs de documento, UID, nomes técnicos (Firestore, banco de dados, transação, tempo real, servidor) nem valores crus do banco ("devolucao", "funcionario"). Número de comprovante pode aparecer como "Nº".
- Don't change: paleta e fonte acima (escolha do usuário); nome "LojaDeRoupasUFSCar" e o ícone de camiseta.
- Don't use: brilhos desfocados e grades de pontos (C11, L10), cartões idênticos com ícone em quadrado colorido (K6), `rounded-2xl shadow` em tudo (K2), rótulos em maiúsculas espaçadas (SD4), metadados com "·" (SD4d), emojis como ícones, gradientes decorativos, dados ou métricas inventados.

## Progresso

Branch: `redesign/identidade-visual` (sem commits; o usuário faz os próprios commits).

| # | Tela | Estado |
|---|---|---|
| 1 | Login (`/`) | Feito |
| 2 | Casca (menu lateral, cabeçalho e menu inferior do celular) + tokens do tema escuro | Pendente |
| 3 | Frente de Caixa (PDV) e comprovante | Pendente |
| 4 | Produtos e modais (novo/editar, excluir) | Feito, aguardando revisão do usuário |
| 5 | Estoque | Pendente |
| 6 | Histórico de vendas | Pendente |
| 7 | Relatórios | Pendente |
| 8 | Estados gerais (verificando permissões, carregando, acesso restrito, rota inexistente) | Pendente |

Decisões: tema = só claro por enquanto (adotado na tela de Produtos; reversível). Códigos RF e jargão técnico removidos dos textos de todas as telas (revisão de textos). Em aberto: criar página "não encontrada" (rota nova).
