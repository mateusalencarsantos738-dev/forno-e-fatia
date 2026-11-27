# Refinamento das animações — etapa 3

## Objetivo

Fazer o movimento parecer parte da identidade **Forno & Fatia** e ajudar o visitante a entender cada ação. A demonstração deve ter energia ao ser explorada, sem parecer um conjunto de efeitos prontos. Este plano refina a interface existente; o visual aprovado, o fluxo do pedido e as fotos continuam como base. A animação da pizza, do queijo e de cenas do produto fica para a etapa futura com Higgsfield.

## Diagnóstico da versão atual

- O mesmo `fade` com subida aparece em seções, categorias e etapas do preparo. A repetição tira força da entrada principal e não comunica diferença entre essas áreas.
- Botões, cards e categorias usam elevação e mudança de cor muito semelhantes. A reação funciona, mas não expressa a marca nem a função de cada elemento.
- A troca da pizza em destaque usa apenas opacidade; a escolha da miniatura e o resultado não parecem conectados.
- Filtros e opções confirmam a seleção com um brilho breve. O estado ativo fica claro, mas a transição não mostra como a escolha mudou o conteúdo ou o preço.
- A nova linha de combos exibe setas inativas no computador quando os dois itens já cabem. Os controles precisam refletir a quantidade real de conteúdo.
- O card que sobe ao passar o mouse precisa manter visível toda a borda superior dentro do carrossel. Esse comportamento já foi corrigido e é uma condição obrigatória do refinamento.

## Direção: o traço vermelho da marca

O logotipo já tem um traço vermelho inclinado. Esse gesto será a assinatura do movimento: um **traço curto que se estende, acompanha uma escolha e se fixa no estado ativo**. Ele aparece onde há direção ou decisão — entrada do destaque, navegação, categoria, filtro e avanço do pedido. O vermelho não deve virar um brilho espalhado pela página. O preto, a fotografia e o espaço ao redor mantêm o peso visual.

Três papéis distintos para o movimento:

1. **Assinatura:** uma única entrada construída na abertura da página inicial. O traço revela o título e conduz ao botão em uma sequência curta; a foto da pizza fica parada.
2. **Continuidade:** quando a pessoa troca de destaque, desliza uma faixa ou escolhe uma opção, o movimento mostra de onde veio e para onde foi o novo estado.
3. **Resposta:** hover, foco, toque e confirmação têm reações rápidas e táteis. O movimento termina assim que a ação fica compreendida.

O resultado deve lembrar o ritmo de um forno aceso e de uma fatia servida, sem desenhar chamas, fumaça, queijo ou ingredientes por CSS.

## Mapa de refinamento

| Área | Movimento proposto | Regra de qualidade |
| --- | --- | --- |
| Abertura do Início | Traço vermelho inicia a composição do texto; título, preço e ação entram em dois tempos, com recorte sutil e duração total curta. | É o único momento de entrada mais expressivo. Foto imóvel; conteúdo legível mesmo se a animação falhar. |
| Cabeçalho e navegação | O sublinhado ativo percorre até a nova aba; links têm resposta de foco e hover sem pular de posição. A troca de página preserva continuidade com uma entrada curta do conteúdo principal. | Sem espera artificial entre telas e sem animar o cabeçalho inteiro a cada clique. |
| Miniaturas do destaque | O contorno vermelho se desloca visualmente para a miniatura escolhida; imagem e texto do destaque fazem uma troca coordenada e rápida. | A escolha deve responder imediatamente; sem giro, zoom ou movimento da pizza. |
| Categorias da página inicial | Ao interagir, o traço acende a borda de entrada do card e o ícone responde uma única vez. O card conserva uma pequena elevação. | Foco por teclado comunica a mesma seleção; sem seis efeitos em cascata a cada rolagem. |
| Faixas de pizzas e combos | Deslizamento direcional, setas com resposta coerente, indicador de posição estável e uma pista visual de que há conteúdo ao lado. | Controles independentes; quando tudo cabe, ocultar ou neutralizar a navegação sem deixar botões mortos em evidência. |
| Cards de produtos | Preservar a subida de 3 px, acrescentar um acento vermelho localizado e dar resposta própria ao botão “Escolher”. | A borda completa permanece visível durante hover e foco; a foto não amplia nem se desloca. |
| Cardápio e busca | O filtro ativo recebe um indicador que acompanha a escolha; a grade atualiza com transição breve, mantendo leitura e posição previsíveis. | Sem piscar a página inteira; resultados e estado vazio ficam disponíveis de imediato. |
| Detalhes | Tamanho e borda mostram a passagem do estado selecionado; preço alterado ganha um realce curto; quantidade responde ao toque. | Foto imóvel; preço nunca desaparece durante a atualização. |
| Sacola | Adicionar um item confirma no botão e no ícone da sacola; quantidade, remoção e total mudam com feedback localizado. | A resposta não atrasa a navegação nem reconstrói visualmente toda a página. |
| Entrega, retirada e pagamento | A escolha destaca o cartão correspondente; o formulário se abre sem salto brusco; a linha de etapas acompanha o avanço. | Foco e campos preenchidos permanecem estáveis; pagamento continua claramente demonstrativo. |
| Confirmação e acompanhamento | Marca de confirmação aparece uma vez; progresso destaca apenas o passo ilustrativo atual. | Nada pulsa indefinidamente ou sugere avanço automático de um pedido real. |
| Nosso preparo e promoção | Um único movimento de composição apresenta cada bloco quando entra na tela; conteúdo interno não repete a mesma subida em cadeia. | Esses trechos apoiam a história da marca sem competir com o destaque inicial. |
| WhatsApp e rodapé | Resposta ao uso, com cor, contorno e foco claros. | Sem pulso contínuo ou chamada de atenção forçada. |

## Ritmo e limites

- Pressionar e confirmar: **100–150 ms**. Hover e foco: **160–240 ms**. Mudança de estado ou conteúdo: **240–400 ms**. Abertura assinada: **até 650 ms no total**.
- Usar uma curva de desaceleração consistente para entradas e uma resposta mais direta para cliques. Saídas serão mais rápidas que entradas.
- O traço vermelho pode aparecer em alguns pontos de decisão; não se repete como enfeite em todo card ou título.
- Elevações de controles e cards continuam pequenas. Nenhum efeito permanente de parallax, brilho, pulso, balanço ou rotação.
- Foto, vídeo e efeitos da pizza ficam fora deste refinamento. O movimento pode atuar na moldura, no texto ou na troca de estado, sem fazer a pizza se mover.
- `prefers-reduced-motion` mantém cor, contorno e estado selecionado claros, mas remove deslocamentos e sequências espaciais. Conteúdo nunca começa oculto por depender de JavaScript.

## Ordem de execução

### 1. Construir a linguagem no Início

Registrar o estado atual em desktop e celular. Refinar primeiro a abertura, as categorias, os dois carrosséis e os cards. Ajustar o traço, os tempos e a intensidade em conjunto, para que pareçam a mesma marca. O protótipo desta fase deve mostrar uma interação completa: entrar, escolher uma categoria, navegar uma faixa e abrir um produto.

**Pronto quando:** a página inicial ganha um momento memorável e as demais respostas têm propósito claro; nenhuma borda some no hover, setas e arraste funcionam e a leitura permanece imediata.

### 2. Levar a linguagem ao cardápio e ao pedido

Aplicar os mesmos princípios aos filtros, detalhes, sacola, entrega e confirmação. Priorizar continuidade entre escolha e resultado, sem copiar a entrada principal para todas as telas. Ajustar o código de renderização apenas onde for necessário para preservar o estado visual entre interações; evitar dependência de animação para o funcionamento.

**Pronto quando:** filtros, opções, preço, quantidade e progresso do pedido respondem de modo consistente, sem flashes genéricos nem perdas de foco ou dados.

### 3. Revisar, simplificar e validar

Remover regras antigas de movimento que duplicam ou contradizem a nova linguagem. Conferir desktop, celular, mouse, toque, teclado e movimento reduzido. Testar entradas repetidas, mudança rápida de opções, extremos dos carrosséis e volta entre telas. Observar fluidez em um celular comum e reduzir efeitos custosos antes de acrescentar qualquer biblioteca.

**Pronto quando:** não há conteúdo escondido, bordas cortadas, animação que atrase uma ação, controles sem resposta ou movimento repetitivo que concorra com a pizza e o pedido.

## Critério final para encerrar a etapa 3

Uma pessoa que abre a demonstração reconhece um gesto visual próprio do Forno & Fatia, entende o que mudou após cada interação e consegue percorrer o pedido sem esperar por animações. O movimento continua agradável e funcional no celular, no teclado e com preferência por movimento reduzido. Só então a etapa 3 pode ser considerada concluída.
