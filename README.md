# Forno & Fatia — demonstração do site

Esta é a demonstração das **etapas 2 e 3**: interface real, navegável, animada e adaptável ao celular para apresentar o produto a pizzarias. Os mockups aprovados guiam o visual, e o [protótipo anterior](prototype.html), montado com imagens de tela inteira, continua disponível.

## Abrir

No diretório do projeto, execute:

```sh
python3 -m http.server 5178
```

Abra [http://localhost:5178](http://localhost:5178). O arquivo principal é `index.html`.

## O que a demonstração permite fazer

- Explorar pizzas e combos em duas faixas horizontais na página inicial, cada uma com setas e navegação por deslize no celular.
- Abrir categorias de pizzas, acompanhamentos, bebidas, combos, sobremesas e promoções diretamente da página inicial.
- Ver uma promoção de exemplo abaixo das faixas do cardápio.
- Buscar e filtrar produtos no cardápio; filtrar pizzas também por estilo.
- Escolher tamanho e borda das pizzas, ajustar a quantidade e adicionar qualquer produto de exemplo à sacola.
- Percorrer identificação como visitante, entrega ou retirada, pagamento demonstrativo, confirmação e acompanhamento.
- Usar o site no celular e no computador. A sacola de demonstração fica salva apenas no navegador local.

**Não há pedido ou pagamento real.** Os produtos adicionais, a promoção, os preços, a taxa de entrega, o endereço da loja e os estados do pedido são exemplos para apresentar o site. O formulário de endereço não envia dados a um servidor. A etapa de pagamento não solicita dados de cartão.

O botão flutuante de WhatsApp também é demonstrativo enquanto não houver número da pizzaria. Para ativar o link, preencha `whatsappNumber` em `app.js` com código do país, DDD e número, usando apenas dígitos.

## Arquivos e próximos passos

- `index.html`, `app.js` e `styles.css`: interface atual.
- `assets/`: fotos e ícones de categorias gerados para esta interface, com versões WebP otimizadas para o site.
- `designs/category-icons/`: arquivos PNG originais dos seis ícones de categorias.
- `prototype.html`, `prototype.js` e `prototype.css`: protótipo da etapa 1.
- [designs/STATUS.md](designs/STATUS.md): aprovação dos mockups. Início, cardápio e sacola ainda usam rascunhos visuais.
- [PLANO_ETAPAS.md](PLANO_ETAPAS.md): etapas de construção. O refinamento das animações fecha a etapa 3 antes do MVP funcional para uma pizzaria piloto.
- [PLANO_ANIMACOES.md](PLANO_ANIMACOES.md): escopo das animações da interface; movimento da pizza com Higgsfield fica para depois.
- [PLANO_REFINAMENTO_ANIMACOES.md](PLANO_REFINAMENTO_ANIMACOES.md): direção visual e ordem de execução para refinar as animações antes de encerrar a etapa 3.
- [PLANO_MVP.md](PLANO_MVP.md): caminho para transformar a demonstração em um produto vendável a pizzarias.
- [CONTRIBUTING.md](CONTRIBUTING.md): fluxo de branches e pull requests para contribuir.
