# Plano de animações — etapa 3

**Objetivo:** dar vida à demonstração e deixar cada ação mais clara, sem atrasar a navegação ou o pedido. Esta etapa anima a interface. A animação da pizza em si fica para depois, com Higgsfield.

## 1. Navegação e estrutura

- **Troca de telas:** entrada curta do conteúdo ao navegar entre Início, Cardápio, Detalhes, Sacola, Identificação, Entrega, Pagamento, Confirmação, Acompanhamento e Nosso preparo. Sem tela de carregamento artificial.
- **Menu superior:** sublinhado vermelho acompanha a aba ativa; links reagem suavemente ao passar o mouse ou receber foco pelo teclado.
- **Busca:** borda e ícone respondem ao foco; resultados do cardápio aparecem suavemente após a pesquisa.
- **Entrada das seções ao rolar:** títulos, categorias, cards, promoção e seção de preparo entram uma vez, em grupos discretos. O conteúdo continua visível se a animação não executar.

## 2. Botões e links

- **Botões principais:** mudança sutil de cor, elevação e pequena resposta ao pressionar; manter o formato aprovado dos botões.
- **Setas dentro dos botões:** deslocamento curto na direção da ação, sempre alinhadas; não alterar a seta aprovada do carrossel.
- **Botões secundários e links de voltar:** resposta discreta de cor e sublinhado ou seta, sem competir com a ação principal.
- **Foco por teclado:** realce claro e imediato, sem movimento que atrapalhe a leitura.
- **WhatsApp:** resposta ao passar o mouse, tocar ou abrir o aviso da demonstração; nada piscando ou chamando atenção continuamente.

## 3. Página inicial

- **Destaque principal:** texto, preço e botão entram em sequência curta quando a página abre. A foto da pizza permanece estática.
- **Miniaturas do destaque:** borda da opção selecionada muda suavemente. Ao escolher outra pizza, a foto e os textos trocam com uma transição curta de opacidade, sem animar a pizza dentro da imagem.
- **Categorias:** cada cartão responde ao mouse, foco e toque com leve elevação, destaque na borda e movimento pequeno do ícone ou seta. A categoria escolhida leva ao cardápio já filtrado.
- **Carrossel do cardápio:** rolagem suave pelos botões no computador; arraste natural no celular; setas respondem ao mouse e indicam claramente quando não há mais itens. O contador acompanha a posição sem saltos visuais.
- **Cards de produtos:** borda e foto respondem discretamente ao mouse/foco; o botão “Escolher” recebe a resposta padrão dos botões.
- **Promoção:** texto e preço entram uma vez ao aparecer na tela; selo de desconto e botão recebem destaque discreto, sem pulso infinito.

## 4. Cardápio, busca e detalhes

- **Filtros de categoria e estilo:** transição entre estados normal, ativo e foco. A lista de produtos atualiza sem movimento excessivo; estado vazio aparece suavemente.
- **Cards do cardápio:** mesma resposta visual dos cards da página inicial, inclusive no botão “Escolher”.
- **Detalhes do produto:** informações e opções entram de forma breve; a foto permanece estática.
- **Tamanho e borda:** seleção troca de cor e contorno suavemente. O preço atualizado recebe um realce curto, sem contagem artificial de números.
- **Quantidade:** botões `+` e `−` respondem ao toque; o valor alterado recebe um realce curto.
- **Adicionar à sacola:** resposta imediata no botão e no indicador da sacola, seguida pela navegação atual para a sacola. A confirmação não deve atrasar a ação.

## 5. Sacola e pedido

- **Itens da sacola:** entrada discreta; ajuste de quantidade e remoção atualizam item e total com transição curta. A sacola vazia aparece com clareza.
- **Resumo do pedido:** mudanças de subtotal, taxa e total recebem um realce breve; os valores permanecem legíveis durante a atualização.
- **Etapas do pedido:** o indicador avança visualmente ao passar por Identificação, Entrega e Pagamento.
- **Entrega ou retirada:** seleção destaca o cartão escolhido; formulário de endereço aparece ou recolhe suavemente sem esconder campos nem atrapalhar o foco.
- **Campos do endereço:** borda e rótulo respondem ao foco; erros nativos de preenchimento continuam claros.
- **Pagamento demonstrativo:** apenas a entrada da página e o botão de simulação. As opções exibidas hoje são ilustrativas e não devem parecer selecionáveis por uma animação.
- **Confirmação:** marca de confirmação e número de exemplo aparecem uma vez, de modo breve. Sem confete ou repetição.
- **Acompanhamento:** a linha de estados revela o passo ilustrativo atual. Não simular avanço automático de um pedido real.

## 6. Nosso preparo e rodapé

- **Etapas do preparo:** fotos e textos entram em sequência curta ao aparecerem na tela; as fotos não recebem movimento contínuo.
- **Links do rodapé:** mesma resposta de hover e foco dos demais links.

## Regras de execução

- Movimento curto e consistente: em geral, cerca de 150–300 ms para respostas e até 500 ms para entradas de seções.
- Usar principalmente opacidade e deslocamentos pequenos. Evitar zoom forte, rotação, parallax e animações infinitas.
- No celular, toque e seleção substituem hover; controles continuam funcionando por arraste e teclado onde aplicável.
- Respeitar `prefers-reduced-motion`: reduzir ou remover transições e rolagem animada sem perder informação.
- Testar no computador e no celular, inclusive navegação por teclado. Nenhuma animação deve bloquear clique, formulário ou leitura.

## Fora desta etapa

- Movimento da pizza, queijo, fumaça, ingredientes ou cenas geradas em Higgsfield. Essas imagens e vídeos serão produzidos e integrados depois.
- Avanço automático de pedido, pagamento real ou qualquer efeito que sugira uma operação real na demonstração.
