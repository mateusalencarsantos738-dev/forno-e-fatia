# Etapas do site demonstrável ao MVP vendável

## Direção visual

- Identidade: fundo preto `#080707`, vermelho da marca `#f21323`, texto claro `#f7f4f1`, cinza de apoio `#a7a2a0`.
- A primeira versão mostrou as imagens de conceito em tela cheia, com áreas clicáveis para percorrer o fluxo.
- A interface atual foi recriada com elementos reais e se adapta ao celular.
- As imagens aprovadas orientam o visual. Início, cardápio e sacola entram como rascunhos visuais até aprovação.

## Etapa 1 — Protótipo navegável (concluída)

**Objetivo:** permitir que uma pizzaria veja a aparência do site e caminhe pelas telas, do início até o acompanhamento do pedido.

**Entrega:** páginas ligadas por navegação e botões simulados: início, cardápio, busca, detalhes, sacola, identificação, entrega, pagamento, confirmação, acompanhamento e nosso preparo. O conteúdo continua sendo imagem; preço, formulário, sacola e pagamento ainda não funcionam de verdade. Uma barra discreta permite visitar qualquer tela.

**Critério de conclusão:** alguém que nunca viu o projeto consegue abrir o link, avançar pelo pedido de demonstração e voltar ao cardápio sem ajuda.

## Etapa 2 — Interface real e adaptação

**Estado:** implementada como demonstração em `index.html`. A apresentação visual ainda pode ser ajustada após a revisão do cliente.

Recriar as telas com elementos de interface reais, usando os mockups como direção. Ajustar dimensões, textos, contraste, navegação por teclado e versão para celular. Definir os componentes compartilhados: cabeçalho, cards de pizza, opções, sacola e resumo do pedido.

**Critério:** não depender mais de imagens de tela inteira para ler ou clicar; layout legível no celular e no desktop.

## Etapa 3 — Animações do site

**Estado:** primeira implementação concluída; refinamento visual planejado e pendente. O escopo inicial está em [PLANO_ANIMACOES.md](PLANO_ANIMACOES.md). O [plano de refinamento](PLANO_REFINAMENTO_ANIMACOES.md) define a linguagem de movimento necessária antes de encerrar esta etapa. A animação da pizza em si será feita depois, com Higgsfield.

**Critério:** animações testadas no celular e no computador, sem atrasar o pedido nem esconder informações.

## Etapa 4 — MVP funcional para uma pizzaria piloto

Substituir dados demonstrativos por cardápio real; fazer detalhe, sacola, endereço, frete, horário e pedidos funcionarem. Criar painel privado simples para a pizzaria receber e atualizar pedidos. Definir com o cliente piloto se o pagamento será na entrega/retirada ou por integração na conta da própria pizzaria.

**Critério:** pedido real chega ao painel com itens, contato, endereço, total e estado corretos.

## Etapa 5 — Piloto e produto repetível

Testar com uma pizzaria real, corrigir dificuldades, documentar configuração de marca, cardápio e operação. Preparar demonstração e proposta comercial. Implantar a segunda pizzaria usando a mesma base, sem refazer o site.

**Critério:** duas lojas podem usar a mesma solução com dados e identidade separados.

## Limite da etapa atual

A interface da etapa 2 serve para **mostrar e validar o fluxo visual e a navegação**. A sacola funciona apenas no navegador de demonstração; não há pedidos, pagamentos, cálculo real de entrega ou painel da pizzaria. O MVP funcional permanece na etapa 4. Detalhes do produto comercial estão em [PLANO_MVP.md](PLANO_MVP.md).
