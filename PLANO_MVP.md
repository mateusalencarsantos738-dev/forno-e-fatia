# Plano do MVP: site de pedidos para pizzarias

**Ordem de execução atualizada:** começar pelo protótipo navegável, depois adaptar a interface e trabalhar as animações em uma etapa própria. Veja [PLANO_ETAPAS.md](PLANO_ETAPAS.md). Este documento detalha o produto que será vendido às pizzarias.

## 1. Objetivo

Criar um produto que possa ser **vendido a pizzarias**: um site próprio, adaptado à marca de cada cliente, onde consumidores veem o cardápio e fazem pedidos. O Forno & Fatia será a **marca de demonstração**, não a marca obrigatória dos futuros clientes.

A estratégia inicial é entregar uma **instalação por pizzaria**, usando a mesma base reutilizável e configurações próprias para cada uma. Isso permite vender e aprender com o primeiro cliente sem construir, agora, uma plataforma complexa de múltiplas lojas.

**Marco de sucesso do MVP:** apresentar uma demonstração convincente, fechar um cliente piloto e colocar a pizzaria dele para receber pedidos reais sem depender de mudanças no código para cada item do cardápio.

## 2. Estado atual

- Há imagens aprovadas para detalhes da pizza, nosso preparo, busca, identificação, entrega com fotos pequenas, pagamento, confirmação e acompanhamento. Registro: [designs/STATUS.md](designs/STATUS.md).
- Página inicial, cardápio e sacola já têm conceitos gerados, mas ainda precisam de aprovação explícita e cópias finais no projeto.
- Ainda não existe site funcional, painel, banco de dados, hospedagem ou integração de pedidos.
- Os mockups contêm preços, avaliações, endereço, prazo e QR code ilustrativos. Eles não são dados reais nem uma cobrança funcional.

## 3. Cliente ideal e proposta de valor

**Cliente piloto ideal:** pizzaria independente que já recebe pedidos por telefone ou WhatsApp, tem cardápio e fotos razoavelmente organizados, possui alguém para operar os pedidos e quer um canal próprio com sua identidade.

**Promessa que o MVP deve comprovar:** a pizzaria ganha um link próprio onde o cliente vê o cardápio, monta o pedido e envia todas as informações de uma vez. A equipe visualiza o pedido e consegue avançar seu estado. Isso reduz o trabalho de conferir itens e endereço em mensagens soltas; essa vantagem precisa ser validada com o piloto, não presumida como resultado garantido.

**Oferta inicial:** configuração da marca, cadastro inicial do cardápio, domínio, site de pedidos, painel simples, treinamento curto e período combinado de suporte. Definir por escrito quais mudanças, integrações e custos recorrentes estão incluídos.

## 4. Produto vendável mínimo

### Para quem compra pizza

1. Página inicial responsiva com marca da pizzaria, horário, atendimento e ação para pedir.
2. Cardápio com categorias, itens, fotos, descrições e preços reais.
3. Detalhe da pizza com tamanho, borda e quantidade, apenas nas combinações que a pizzaria vende.
4. Sacola editável com subtotal, taxa de entrega e total claros.
5. Escolha entre entrega e retirada; endereço e telefone quando necessários.
6. Finalização como visitante, sem criar conta.
7. Confirmação com número do pedido e instruções de contato.
8. Acompanhamento simples por estado: recebido, em preparo, pronto/saiu para entrega, concluído.

### Para a pizzaria

1. Painel privado com pedidos novos e detalhes completos.
2. Aviso confiável de pedido novo e botão para aceitar/atualizar/cancelar.
3. Cadastro e edição de produtos, variantes, preços, fotos e disponibilidade.
4. Configuração de horário, retirada, áreas/CEPs atendidos, taxa e pedido mínimo.
5. Configuração básica de nome, logo, cores, contatos e textos da loja.
6. Um modo claro de marcar a loja como aberta ou fechada.

### Pagamento no primeiro piloto

Para chegar à primeira venda mais rápido, a versão inicial pode oferecer **pagamento na entrega/retirada**, se a pizzaria piloto aceitar esse processo. Se o piloto exigir pagamento online, integrar um checkout hospedado na **conta da própria pizzaria** antes do lançamento dela. A escolha depende da operação do cliente e deve aparecer claramente na proposta comercial.

A tela de pagamento aprovada é uma direção visual; não deve exibir um QR code gerado como imagem. Em uma integração real, o provedor informa o estado do pagamento, inclusive por notificações ao servidor. O [Checkout Pro](https://www.mercadopago.com.br/developers/pt/docs/prestashop/payment-configuration/checkout-pro?scope=prod) e suas [notificações](https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-preferences/payment-notifications) são uma opção a avaliar. Nunca marcar o pedido como pago apenas porque o navegador voltou à tela de sucesso.

## 5. O que fica fora do primeiro MVP

- Cadastro obrigatório de consumidores, histórico de compras e fidelidade.
- Avaliações, busca avançada, promoções e cupons.
- Pizza meio a meio, combos complexos e muitos adicionais, salvo necessidade comprovada no piloto.
- Rastreamento por GPS e app para entregador.
- Plataforma de autosserviço para criar dezenas de pizzarias sem ajuda.
- Painel financeiro avançado, programa de afiliados e aplicativo nativo.
- Personalização visual ilimitada por cliente; oferecer um conjunto definido de ajustes.

As telas já aprovadas podem ser simplificadas na primeira entrega. Ter um mockup não obriga a implementar toda a função agora.

## 6. Base reutilizável e limites por cliente

Construir **uma base de produto** com: vitrine pública, sacola, checkout, pedidos e painel. Os dados de cada pizzaria devem ficar separados: cardápio, clientes finais, pedidos, domínio, fotos, horários, frete e credenciais de pagamento. A personalização inicial será por configuração e conteúdo, mantendo o mesmo fluxo principal.

Não criar uma cópia diferente do código para cada cliente. Ajustes específicos precisam entrar na base como opção reutilizável ou ser cotados separadamente. Hospedagem, domínio, provedor de pagamento, envio de mensagens e suporte terão responsáveis e custos definidos antes da venda.

## 7. Etapas do produto funcional após o protótipo

### Etapa 0 — Fechar a proposta

Definir o perfil do piloto, a oferta padrão, o que está incluído, cobrança de implantação e mensalidade/suporte, quem fornece domínio/fotos/cardápio e quem opera pedidos. Criar uma ficha curta de levantamento para cada pizzaria.

**Saída:** uma proposta de uma página, lista de requisitos do piloto e escopo claro do MVP.

### Etapa 1 — Fechar o design demonstrável

Aprovar página inicial, cardápio e sacola. Conferir consistência de navegação, preços, nomes e estados. Adaptar as principais telas para celular. Criar um conjunto de dados fictícios da pizzaria Forno & Fatia, identificado como demonstração.

**Saída:** fluxo visual completo, inclusive em celular, pronto para implementar e mostrar em reunião.

### Etapa 2 — Construir o fluxo de pedido

Implementar vitrine, cardápio, detalhe, sacola, entrega/retirada, confirmação e acompanhamento simples. Criar painel de pedidos e configuração básica de cardápio, preço, horário e disponibilidade. Usar uma fonte única para calcular valores no servidor.

**Saída:** pedido de teste chega uma vez ao painel com itens, variantes, contato, entrega/retirada e total corretos.

### Etapa 3 — Preparar para o primeiro cliente

Adicionar configuração de marca e domínio por pizzaria; carregar o cardápio real do piloto; configurar horário, região e taxa. Treinar a equipe. Se houver cobrança online, integrar a conta do cliente e testar pagamento aprovado, pendente e recusado.

**Saída:** a pizzaria piloto consegue receber e concluir pedidos sem intervenção técnica.

### Etapa 4 — Piloto e primeira venda

Fazer pedidos controlados com a equipe e alguns clientes convidados. Observar erros de cardápio, endereço, preço, notificações e operação. Corrigir bloqueios, formalizar a entrega e abrir ao público da pizzaria.

**Saída:** primeira pizzaria usando o site para pedidos reais, com suporte combinado.

### Etapa 5 — Transformar o piloto em produto repetível

Documentar configuração e implantação; reduzir trabalho manual de cadastro; criar material de demonstração e prova do piloto com autorização. Só então decidir se vale construir uma plataforma de autosserviço, mais integrações ou novas opções de design.

**Saída:** segunda pizzaria pode ser implantada usando o mesmo processo e a mesma base, sem refazer o projeto.

## 8. Critérios mínimos antes de vender como solução pronta

- Demonstração funcional em celular e desktop, sem botões que parecem funcionar mas não funcionam.
- Cardápio editável e valores consistentes em detalhe, sacola, checkout e painel.
- Pedido não duplicado; aviso de novo pedido; equipe consegue atualizar estados.
- Loja fechada, produto indisponível e CEP fora da área tratados claramente.
- Páginas de erro e contato para resolver problema com pedido.
- Painel protegido e dados de pizzarias diferentes isolados.
- Informações pessoais coletadas apenas para operar o pedido e acesso restrito. A [ANPD oferece orientações de segurança para agentes de pequeno porte](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte?trk=article-ssr-frontend-pulse_little-text-block).
- Termos da oferta, propriedade do domínio, custos externos, suporte, cancelamento e responsabilidade operacional claros para o cliente.
- Se houver pagamento online, a conta recebedora e a confirmação de pagamento pertencem ao fluxo da pizzaria cliente.

## 9. Como vender e validar sem construir demais

1. Selecionar poucas pizzarias com o perfil do piloto e conversar sobre o processo atual de pedidos.
2. Mostrar a demo Forno & Fatia no celular e simular um pedido completo, incluindo o painel.
3. Perguntar quais adaptações são indispensáveis e quais podem esperar; registrar objeções recorrentes.
4. Oferecer um piloto com escopo, prazo de implantação e suporte definidos.
5. Medir se o cliente de fato usa o site, quantos pedidos chegam, onde consumidores abandonam a compra e quanto trabalho manual ainda sobra.
6. Ajustar a oferta antes de procurar mais clientes. Evitar prometer integrações ou recursos que ainda não foram testados.

Não fixar preço apenas pelo visual dos mockups. A proposta deve considerar implantação, hospedagem, manutenção, suporte, custos de terceiros e o valor percebido pelo cliente. A formalização comercial deve definir quem emite cobrança e assume o contrato.

## 10. Decisões pendentes

| Decisão | Padrão recomendado para começar |
| --- | --- |
| Tipo de venda | Serviço de implantação + manutenção de um produto reutilizável, primeiro com um cliente piloto. |
| Pagamento | Na entrega/retirada se o piloto aceitar; checkout online na conta do cliente se for requisito para lançar. |
| Personalização | Logo, cores, domínio, fotos, textos e cardápio; sem layout exclusivo por cliente no pacote básico. |
| Operação | A pizzaria recebe, aceita, prepara e atualiza seus próprios pedidos. |
| Design pendente | Aprovar início, cardápio e sacola; salvar as versões finais no projeto. |
| Piloto | Escolher uma pizzaria real e levantar cardápio, logística, contato, horário e formas de pagamento. |

## Próxima ação

Fechar a oferta da etapa 0 e aprovar as três telas pendentes. Depois implementar a demo funcional do fluxo de pedido e o painel mínimo. **O primeiro cliente piloto é o teste decisivo do produto; uma plataforma para muitas pizzarias vem depois.**
