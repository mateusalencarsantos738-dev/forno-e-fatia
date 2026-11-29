const pizzas = [
  { id: "margherita", name: "Margherita", category: "Clássicas", price: 3850, image: "margherita.webp", description: "Molho de tomate italiano, muçarela de búfala fresca, manjericão e azeite extravirgem." },
  { id: "pepperoni", name: "Pepperoni", category: "Clássicas", price: 4490, image: "pepperoni.webp", description: "Molho de tomate italiano, muçarela, pepperoni artesanal e orégano." },
  { id: "quatro-queijos", name: "Quatro Queijos", category: "Especiais", price: 4690, image: "quatro-queijos.webp", description: "Muçarela, provolone, parmesão e gorgonzola sobre massa de fermentação natural." },
  { id: "calabresa", name: "Calabresa", category: "Clássicas", price: 4290, image: "calabresa.webp", description: "Molho de tomate italiano, muçarela, calabresa defumada e cebola roxa." },
  { id: "portuguesa", name: "Portuguesa", category: "Especiais", price: 4590, image: "portuguesa.webp", description: "Muçarela, presunto, ovos cozidos, azeitonas verdes e cebola roxa." },
  { id: "vegetariana", name: "Vegetariana", category: "Vegetarianas", price: 4390, image: "vegetariana.webp", description: "Molho de tomate italiano, muçarela e legumes grelhados com manjericão." }
];

const extras = [
  { id: "pao-de-alho", name: "Pão de alho", category: "Acompanhamentos", price: 1890, image: "pao-de-alho.webp", description: "Fatias douradas no forno com creme de alho, muçarela e ervas." },
  { id: "refrigerante", name: "Refrigerante", category: "Bebidas", price: 890, image: "refrigerante.webp", description: "Refrigerante gelado, servido em garrafa de 350 ml." },
  { id: "combo-da-casa", name: "Combo da casa", category: "Combos", price: 6490, image: "combo.webp", description: "Pizza Margherita média, pão de alho e refrigerante para compartilhar." },
  { id: "brownie", name: "Brownie com sorvete", category: "Sobremesas", price: 1690, image: "brownie.webp", description: "Brownie de chocolate com sorvete de creme e calda de chocolate." },
  { id: "combo-da-semana", name: "Combo da semana", category: "Promoções", price: 5190, originalPrice: 6490, image: "combo.webp", description: "Pizza Margherita média, pão de alho e refrigerante em uma oferta de demonstração." }
];
const products = [...pizzas, ...extras];
const byId = Object.fromEntries(products.map((product) => [product.id, product]));
const categories = ["Todas", "Pizzas", "Acompanhamentos", "Bebidas", "Combos", "Sobremesas", "Promoções"];
const categoryIcons = {
  Pizzas: "pizzas.webp",
  Acompanhamentos: "acompanhamentos.webp",
  Bebidas: "bebidas.webp",
  Combos: "combos.webp",
  Sobremesas: "sobremesas.webp",
  "Promoções": "promocoes.webp"
};
const categoryIcon = (category) => `<img src="./assets/icons/${categoryIcons[category]}" alt="" width="62" height="62" loading="lazy" />`;
const arrowIcon = (direction = "right") => `<svg class="arrow-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${direction === "left" ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"}"/></svg>`;
const money = (cents) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const productImage = (product) => `./assets/${pizzas.includes(product) ? "pizzas" : "menu"}/${product.image}`;
const isPizza = (product) => pizzas.includes(product);
const productRoute = (product) => `#${isPizza(product) ? "pizza" : "produto"}/${product.id}`;
const productVariant = (product, item) => isPizza(product) ? `${item.size} · Borda ${item.crust.toLowerCase()}` : "Unidade";

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("forno-fatia-demo-cart") || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((item) => {
      const product = byId[item.id];
      return product && Number.isInteger(item.qty) && item.qty > 0 && item.qty <= 20 && (isPizza(product)
        ? ["Individual", "Média", "Grande"].includes(item.size) && ["Tradicional", "Recheada"].includes(item.crust)
        : item.size === "Único" && item.crust === "Sem borda");
    });
  } catch { return []; }
}

const state = {
  cart: readCart(),
  category: "Todas",
  pizzaStyle: "Todas",
  heroIndex: 0,
  detailSize: "Média",
  detailCrust: "Tradicional",
  detailQty: 1,
  deliveryMode: "entrega",
  paymentMethod: "pix",
  address: {},
  demoOrder: false
};

const routes = ["inicio", "cardapio", "busca", "pizza", "produto", "sacola", "identificacao", "entrega", "pagamento", "confirmacao", "acompanhamento", "preparo"];
const deliveryFee = 790;
// Número da pizzaria com código do país e DDD, somente dígitos. Ex.: 5511999999999.
const whatsappNumber = "";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let lastRenderedRoute = null;
let pendingCartFeedback = false;
const revealedSections = new Set();
const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add("motion-visible");
    revealedSections.add(entry.target.dataset.motionKey);
    observer.unobserve(entry.target);
  }
}, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }) : null;

function observeSections() {
  const targets = [...document.querySelectorAll(".home-categories-heading, .home-menu-heading, .promo-copy, .home-next, .process-grid")];
  for (const [index, target] of targets.entries()) {
    target.dataset.motionKey = `${currentRoute().page}:${index}`;
    if (!revealedSections.has(target.dataset.motionKey) && !reducedMotion.matches) revealObserver?.observe(target);
  }
}

function renderWhatsApp() {
  const icon = `<svg viewBox="0 0 32 32" width="27" height="27" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11 20l-2 6 6.2-2A13 13 0 1 0 16 3Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M11.5 9.5c-1.1.6-1.3 1.9-.8 3.2 1.4 3.9 4.5 7 8.4 8.4 1.3.5 2.6.3 3.2-.8l-2.8-2.2-1.7 1.3a10 10 0 0 1-5.2-5.2l1.3-1.7-2.4-3Z" fill="currentColor"/></svg>`;
  const widget = document.querySelector("#whatsapp-widget");
  const digits = whatsappNumber.replace(/\D/g, "");
  widget.innerHTML = digits
    ? `<a class="whatsapp-button" href="https://wa.me/${digits}" target="_blank" rel="noopener noreferrer" aria-label="Conversar com a pizzaria pelo WhatsApp">${icon}<span>WhatsApp</span></a>`
    : `<div class="whatsapp-popover" id="whatsapp-popover" hidden><strong>WhatsApp da pizzaria</strong><p>O número será configurado quando esta demonstração for personalizada para uma loja.</p></div><button class="whatsapp-button" type="button" data-action="whatsapp-demo" aria-label="Informações sobre o WhatsApp da pizzaria" aria-expanded="false" aria-controls="whatsapp-popover">${icon}<span>WhatsApp</span></button>`;
}

function currentRoute() {
  const raw = decodeURIComponent(location.hash.slice(1) || "inicio");
  const [path, query = ""] = raw.split("?");
  const [page, id] = path.split("/");
  return { page: routes.includes(page) ? page : "inicio", id, query: new URLSearchParams(query) };
}

function cartCount() { return state.cart.reduce((sum, item) => sum + item.qty, 0); }
function variantPrice(product, size, crust) {
  if (!isPizza(product)) return product.price;
  const sizePrice = size === "Individual" ? Math.round(product.price * .72 / 10) * 10 : size === "Grande" ? Math.round(product.price * 1.45 / 10) * 10 : product.price;
  return sizePrice + (crust === "Recheada" ? 800 : 0);
}
function subtotal() { return state.cart.reduce((sum, item) => sum + variantPrice(byId[item.id], item.size, item.crust) * item.qty, 0); }
function total() { return subtotal() + (state.deliveryMode === "entrega" && state.cart.length ? deliveryFee : 0); }
function saveCart() { try { localStorage.setItem("forno-fatia-demo-cart", JSON.stringify(state.cart)); } catch {} }
function announce(message) { document.querySelector("#announcement").textContent = message; }
function navigate(route) { location.hash = route; }

function renderHeader(page) {
  const nav = (label, route, active) => `<a class="nav-link ${active ? "active" : ""}" href="#${route}" ${active ? 'aria-current="page"' : ""}>${label}</a>`;
  document.querySelector("#site-header").innerHTML = `
    <div class="header-inner">
      <a class="wordmark" href="#inicio" aria-label="Forno e Fatia, início">Forno <span>&</span> Fatia</a>
      <nav class="primary-nav" aria-label="Principal">
        ${nav("Início", "inicio", page === "inicio")}
        ${nav("Cardápio", "cardapio", ["cardapio", "busca", "pizza", "produto"].includes(page))}
        ${nav("Nosso preparo", "preparo", page === "preparo")}
        <a class="nav-link" href="#contato" data-footer-jump>Contato</a>
      </nav>
      <form class="header-search" id="header-search" role="search">
        <span aria-hidden="true">⌕</span><input name="termo" type="search" aria-label="Buscar no cardápio" placeholder="Buscar no cardápio" autocomplete="off" />
      </form>
      <a class="header-cart" href="#sacola" aria-label="Abrir sacola com ${cartCount()} ${cartCount() === 1 ? "item" : "itens"}"><span aria-hidden="true">▢</span><span>Sacola <strong>${cartCount() ? `(${cartCount()})` : "vazia"}</strong><small>${money(subtotal())}</small></span></a>
    </div>`;
}

function pizzaCard(pizza) {
  return `<article class="pizza-card">
    <a class="pizza-card-image" href="${productRoute(pizza)}" aria-label="Ver detalhes de ${pizza.name}"><img src="${productImage(pizza)}" alt="${isPizza(pizza) ? "Pizza " : ""}${pizza.name}" loading="lazy" /></a>
    <div class="pizza-card-body"><div><span class="product-eyebrow">${pizza.category}</span><h3><a href="${productRoute(pizza)}">${pizza.name}</a></h3><p>${pizza.description}</p></div>
    <div class="pizza-card-bottom"><strong>${money(pizza.price)}</strong><a class="button button-small card-choose" href="${productRoute(pizza)}"><span>Escolher</span>${arrowIcon()}</a></div></div>
  </article>`;
}

function homeMenuRow(id, title, items) {
  const trackId = `home-${id}-track`;
  const label = title.toLowerCase();
  return `<div class="home-menu-row home-menu-row--${id}" aria-labelledby="home-${id}-title">
    <div class="home-menu-row-heading"><h3 id="home-${id}-title">${title}</h3>
      <div class="home-menu-controls"><span class="carousel-position" aria-live="polite">01 / ${String(items.length).padStart(2, "0")}</span><button class="carousel-arrow" type="button" data-action="carousel-prev" data-carousel="${trackId}" aria-label="Ver ${label} anteriores" disabled>${arrowIcon("left")}</button><button class="carousel-arrow" type="button" data-action="carousel-next" data-carousel="${trackId}" aria-label="Ver mais ${label}">${arrowIcon()}</button></div>
    </div>
    <div class="home-menu-track" id="${trackId}" tabindex="0" aria-label="${title} do cardápio. Use as setas ou deslize para ver mais.">${items.map(pizzaCard).join("")}</div>
    <p class="carousel-hint">Deslize para ver mais ${label} <span aria-hidden="true">→</span></p>
  </div>`;
}

function renderHome() {
  const pizza = pizzas[state.heroIndex % 3];
  const offer = byId["combo-da-semana"];
  const combos = [byId["combo-da-casa"], offer];
  return `<section class="hero page-shell" aria-labelledby="home-title">
    <div class="hero-ghost" aria-hidden="true">PIZZA</div>
    <div class="hero-image"><img src="${productImage(pizza)}" alt="Pizza ${pizza.name} artesanal" /></div>
    <div class="hero-copy"><p class="hero-kicker">Pizza artesanal de fermentação natural</p><h1 id="home-title">${pizza.name}</h1><p>${pizza.description}</p>
      <div class="hero-actions"><strong>${money(pizza.price)}</strong><a class="button hero-cta" href="#pizza/${pizza.id}"><span>Escolher pizza</span>${arrowIcon()}</a></div>
    </div>
    <div class="hero-picker" aria-label="Pizzas em destaque">${pizzas.slice(0, 3).map((item, index) => `<button type="button" class="hero-thumb ${index === state.heroIndex ? "selected" : ""}" data-action="hero" data-index="${index}" aria-label="Mostrar pizza ${item.name}" aria-pressed="${index === state.heroIndex}"><img src="${productImage(item)}" alt="" /></button>`).join("")}</div>
  </section>
  <section class="home-categories page-shell" aria-labelledby="home-categories-title"><div class="home-categories-heading"><p class="section-kicker">Tem mais saindo do forno</p><h2 id="home-categories-title">O que você procura?</h2></div><div class="category-shortcuts">${categories.slice(1).map((category) => `<button type="button" class="category-shortcut" data-action="home-category" data-category="${category}" aria-label="Ver ${category.toLowerCase()} no cardápio"><span class="category-shortcut-icon" aria-hidden="true">${categoryIcon(category)}</span><strong>${category}</strong><span class="category-shortcut-arrow" aria-hidden="true">↗</span></button>`).join("")}</div></section>
  <section class="home-menu page-shell" aria-labelledby="home-menu-title">
    <div class="home-menu-heading"><div><p class="section-kicker">Escolha sua próxima fatia</p><h2 id="home-menu-title">Nosso cardápio</h2><p class="home-menu-lead">Explore pizzas e combos para montar o pedido do seu jeito.</p></div></div>
    ${homeMenuRow("pizzas", "Pizzas", pizzas)}
    ${homeMenuRow("combos", "Combos", combos)}
    <div class="home-menu-footer"><a class="button button-outline" href="#cardapio">Ver cardápio completo <span aria-hidden="true">→</span></a></div>
  </section>
  <section class="home-promo page-shell" aria-labelledby="promo-title"><div class="promo-panel"><div class="promo-copy"><p class="promo-kicker">Oferta de demonstração</p><h2 id="promo-title">O trio perfeito para a sua noite.</h2><p>Pizza Margherita média, pão de alho e refrigerante no Combo da Semana.</p><div class="promo-price"><span>${money(offer.originalPrice)}</span><strong>${money(offer.price)}</strong><em>20% OFF</em></div><a class="button" href="#produto/combo-da-semana">Ver promoção <span aria-hidden="true">→</span></a></div><img src="./assets/menu/combo.webp" alt="Pizza Margherita, pão de alho e refrigerante do Combo da Semana" loading="lazy" /></div></section>
  <section class="home-next page-shell"><div><p class="section-kicker">Feitas no forno, feitas com calma</p><h2>Uma boa fatia começa na massa.</h2></div><p>Ingredientes selecionados e massa de fermentação natural em cada pizza.</p><a class="text-link" href="#preparo">Conheça nosso preparo →</a></section>`;
}

function renderCatalog(searchTerm = "") {
  const normalized = searchTerm.trim().toLocaleLowerCase("pt-BR");
  const matches = products.filter((pizza) => {
    const categoryMatches = state.category === "Todas" || (state.category === "Pizzas" ? isPizza(pizza) : pizza.category === state.category);
    const styleMatches = state.category !== "Pizzas" || state.pizzaStyle === "Todas" || pizza.category === state.pizzaStyle;
    const termMatches = !normalized || `${pizza.name} ${pizza.description} ${pizza.category}`.toLocaleLowerCase("pt-BR").includes(normalized);
    return categoryMatches && styleMatches && termMatches;
  });
  const isSearch = Boolean(searchTerm);
  return `<div class="page-shell catalog-page">
    <div class="page-heading"><div><p class="section-kicker">Forno & Fatia</p><h1>${isSearch ? `Resultados para <em>${escapeHtml(searchTerm)}</em>` : "Cardápio"}</h1></div><p>${isSearch ? `${matches.length} ${matches.length === 1 ? "produto encontrado" : "produtos encontrados"}` : "Pizzas, acompanhamentos, bebidas, combos e sobremesas para montar o pedido do seu jeito."}</p></div>
    <div class="filters" role="group" aria-label="Filtrar produtos por categoria">${categories.map((category) => `<button type="button" data-action="category" data-category="${category}" class="filter ${state.category === category ? "active" : ""}" aria-pressed="${state.category === category}">${category}</button>`).join("")}</div>
    ${state.category === "Pizzas" ? `<div class="style-filters" role="group" aria-label="Filtrar estilos de pizza">${["Todas", "Clássicas", "Especiais", "Vegetarianas"].map((style) => `<button type="button" data-action="pizza-style" data-style="${style}" class="style-filter ${state.pizzaStyle === style ? "active" : ""}" aria-pressed="${state.pizzaStyle === style}">${style}</button>`).join("")}</div>` : ""}
    ${matches.length ? `<div class="pizza-grid">${matches.map(pizzaCard).join("")}</div>` : `<div class="empty-state"><h2>Nenhum produto encontrado</h2><p>Tente outro termo ou veja todas as opções do cardápio.</p><button class="button" type="button" data-action="reset-search">Ver cardápio</button></div>`}
  </div>`;
}

function optionButton(group, value, selected) {
  return `<button type="button" class="option ${selected ? "selected" : ""}" data-action="${group}" data-value="${value}" aria-pressed="${selected}">${value}</button>`;
}

function renderDetail(id) {
  const pizza = byId[id] || pizzas[0];
  if (!isPizza(pizza)) return renderExtraDetail(pizza);
  const price = variantPrice(pizza, state.detailSize, state.detailCrust) * state.detailQty;
  return `<div class="page-shell detail-page">
    <a class="back-link detail-mobile-back" href="#cardapio">‹ Voltar ao cardápio</a>
    <div class="detail-copy"><a class="back-link" href="#cardapio">‹ Voltar ao cardápio</a><p class="section-kicker">Pizza artesanal</p><h1>${pizza.name}</h1><p class="detail-description">${pizza.description}</p>
      <fieldset class="choice-group"><legend>Tamanho</legend><div class="option-row">${["Individual", "Média", "Grande"].map((size) => optionButton("size", size, state.detailSize === size)).join("")}</div></fieldset>
      <fieldset class="choice-group"><legend>Borda</legend><div class="option-row">${["Tradicional", "Recheada"].map((crust) => optionButton("crust", crust, state.detailCrust === crust)).join("")}</div></fieldset>
      <div class="detail-purchase"><div><span class="field-label">Quantidade</span><div class="quantity-control"><button type="button" data-action="detail-decrease" aria-label="Diminuir quantidade">−</button><span aria-live="polite">${state.detailQty}</span><button type="button" data-action="detail-increase" aria-label="Aumentar quantidade">+</button></div></div><strong>${money(price)}</strong></div>
      <button class="button button-wide" type="button" data-action="add-to-cart" data-id="${pizza.id}">Adicionar à sacola <span aria-hidden="true">→</span></button>
    </div>
    <div class="detail-visual"><img class="detail-main-image" src="${productImage(pizza)}" alt="Pizza ${pizza.name} sobre tábua de madeira" /><div class="ingredient-note"><span>Feita na hora</span><span>Massa de fermentação natural</span></div></div>
  </div>`;
}

function renderExtraDetail(product) {
  return `<div class="page-shell detail-page extra-detail-page">
    <a class="back-link detail-mobile-back" href="#cardapio">‹ Voltar ao cardápio</a>
    <div class="detail-copy"><a class="back-link" href="#cardapio">‹ Voltar ao cardápio</a><p class="section-kicker">${product.category}</p><h1>${product.name}</h1><p class="detail-description">${product.description}</p>
      ${product.originalPrice ? `<p class="detail-offer"><span>${money(product.originalPrice)}</span><strong>${money(product.price)}</strong><em>20% OFF</em></p>` : ""}
      <div class="detail-purchase"><div><span class="field-label">Quantidade</span><div class="quantity-control"><button type="button" data-action="detail-decrease" aria-label="Diminuir quantidade">−</button><span aria-live="polite">${state.detailQty}</span><button type="button" data-action="detail-increase" aria-label="Aumentar quantidade">+</button></div></div><strong>${money(product.price * state.detailQty)}</strong></div>
      <button class="button button-wide" type="button" data-action="add-to-cart" data-id="${product.id}">Adicionar à sacola <span aria-hidden="true">→</span></button>
    </div>
    <div class="detail-visual"><img class="detail-main-image" src="${productImage(product)}" alt="${product.name}" /><div class="ingredient-note"><span>Item de demonstração</span><span>Personalizável para cada pizzaria</span></div></div>
  </div>`;
}

function renderCart() {
  if (!state.cart.length) return `<div class="page-shell empty-cart"><p class="section-kicker">Sua sacola</p><h1>Ainda não escolheu nada?</h1><p>Veja o cardápio e encontre seus favoritos.</p><a class="button" href="#cardapio">Ver cardápio →</a></div>`;
  return `<div class="page-shell cart-page"><div class="page-heading"><div><p class="section-kicker">Seu pedido</p><h1>Minha sacola</h1></div><p>Confira os itens antes de continuar.</p></div>
    <div class="cart-layout"><div class="cart-items">${state.cart.map((item, index) => {
      const product = byId[item.id]; return `<article class="cart-item"><img src="${productImage(product)}" alt="${product.name}" /><div class="cart-item-info"><h2>${product.name}</h2><p>${product.description}</p><span>${productVariant(product, item)}</span><div class="cart-item-actions"><div class="quantity-control"><button type="button" data-action="cart-decrease" data-index="${index}" aria-label="Diminuir quantidade de ${product.name}">−</button><span>${item.qty}</span><button type="button" data-action="cart-increase" data-index="${index}" aria-label="Aumentar quantidade de ${product.name}">+</button></div><button class="quiet-button" type="button" data-action="cart-remove" data-index="${index}">Remover</button></div></div><strong>${money(variantPrice(product, item.size, item.crust) * item.qty)}</strong></article>`;
    }).join("")}</div>${renderSummary("identificacao", "Continuar pedido")}</div></div>`;
}

function renderSummary(nextRoute, buttonText) {
  const item = state.cart[0];
  return `<aside class="summary-card"><h2>Seu pedido</h2>${item ? `<img class="summary-photo" src="${productImage(byId[item.id])}" alt="${byId[item.id].name}" /><div class="summary-product"><strong>${byId[item.id].name}</strong><span>${productVariant(byId[item.id], item)} · ${item.qty} ${item.qty === 1 ? "unidade" : "unidades"}</span></div>` : ""}
    ${state.cart.length > 1 ? `<ul class="summary-extra">${state.cart.slice(1).map((extra) => `<li><span>${extra.qty} × ${byId[extra.id].name}</span><strong>${money(variantPrice(byId[extra.id], extra.size, extra.crust) * extra.qty)}</strong></li>`).join("")}</ul>` : ""}
    <dl><div><dt>Subtotal</dt><dd>${money(subtotal())}</dd></div><div><dt>Taxa de entrega</dt><dd>${state.deliveryMode === "entrega" ? money(deliveryFee) : "Retirada grátis"}</dd></div><div class="summary-total"><dt>Total</dt><dd>${money(total())}</dd></div></dl>
    ${nextRoute ? `<a class="button button-wide" href="#${nextRoute}">${buttonText} <span aria-hidden="true">→</span></a>` : ""}</aside>`;
}

function renderIdentification() {
  return `<div class="page-shell identity-page">${checkoutSteps(0)}<div class="center-heading"><p class="section-kicker">Quase lá</p><h1>Como deseja continuar?</h1><p>Para esta demonstração, siga como visitante. Nenhuma conta será criada.</p></div>
    <div class="identity-card"><div class="identity-icon" aria-hidden="true">↗</div><div><h2>Continuar como visitante</h2><p>Escolha a forma de receber e veja o restante do pedido sem criar uma conta.</p></div><a class="button" href="#entrega">Continuar →</a></div>
    <p class="identity-footnote">Entrada e criação de conta entram em uma versão futura do produto.</p></div>`;
}

function checkoutSteps(current) {
  const steps = ["Identificação", "Entrega ou retirada", "Pagamento"];
  return `<ol class="checkout-steps" aria-label="Etapas do pedido">${steps.map((step, index) => {
    const status = index === current ? 'class="current" aria-current="step"' : index < current ? 'class="complete"' : "";
    return `<li ${status}>${index + 1}. ${step}</li>`;
  }).join("")}</ol>`;
}

function formField(label, name, placeholder, required = true, extra = "") {
  const value = escapeHtml(state.address[name] || "");
  return `<label class="form-field"><span>${label}${required ? " <b>*</b>" : ""}</span><input name="${name}" value="${value}" placeholder="${placeholder}" ${required ? "required" : ""} ${extra} /></label>`;
}

function renderDelivery() {
  const isDelivery = state.deliveryMode === "entrega";
  return `<div class="page-shell delivery-page">${checkoutSteps(1)}<div class="delivery-layout"><div><p class="section-kicker">Seu pedido, do seu jeito</p><h1>Como você quer receber?</h1><p class="page-lead">Escolha a forma de recebimento e informe os detalhes.</p>
      <div class="delivery-options" role="group" aria-label="Forma de recebimento"><button type="button" class="delivery-option ${isDelivery ? "selected" : ""}" data-action="delivery-mode" data-value="entrega" aria-pressed="${isDelivery}"><img src="./assets/places/entrega.webp" alt="" /><span><strong>Entrega em casa</strong><small>Receba no seu endereço.</small></span><span class="radio-dot"></span></button><button type="button" class="delivery-option ${!isDelivery ? "selected" : ""}" data-action="delivery-mode" data-value="retirada" aria-pressed="${!isDelivery}"><img src="./assets/places/retirada.webp" alt="" /><span><strong>Retirar na loja</strong><small>Busque sua pizza no balcão.</small></span><span class="radio-dot"></span></button></div>
      <form id="delivery-form" class="address-card">${isDelivery ? `<h2>Endereço de entrega</h2><div class="form-grid">${formField("CEP", "cep", "Digite o CEP", true, 'inputmode="numeric" pattern="[0-9]{5}-?[0-9]{3}"')}${formField("Número", "numero", "Nº do imóvel")}${formField("Rua", "rua", "Nome da rua")}${formField("Bairro", "bairro", "Nome do bairro")}${formField("Complemento", "complemento", "Apto, bloco, casa", false)}${formField("Cidade", "cidade", "Sua cidade")}</div><label class="form-field"><span>Instruções de entrega</span><textarea name="instrucoes" rows="2" placeholder="Portaria, ponto de referência, preferências...">${escapeHtml(state.address.instrucoes || "")}</textarea></label>` : `<h2>Retirada na loja</h2><p>Você poderá buscar o pedido no balcão. O endereço e o horário reais serão configurados pela pizzaria cliente.</p>`}<button class="button button-wide" type="submit">Continuar para pagamento <span aria-hidden="true">→</span></button></form>
    </div>${renderSummary(null, "")}</div></div>`;
}

function renderPayment() {
  return `<div class="page-shell payment-page">${checkoutSteps(2)}<div class="checkout-layout"><div><a class="back-link" href="#entrega">‹ Voltar para entrega</a><p class="section-kicker">Demonstração</p><h1>Pagamento</h1><p class="page-lead">Veja como esta etapa ficará no site da pizzaria.</p><div class="notice"><strong>Pagamento não disponível nesta demonstração.</strong><span>Não informe dados de cartão nem faça transferências. O botão abaixo apenas mostra a próxima tela.</span></div><div class="payment-options"><span class="payment-option selected">Pix</span><span class="payment-option">Cartão</span><span class="payment-option">Pagar na entrega</span></div><button class="button button-wide" type="button" data-action="simulate-order">Simular confirmação <span aria-hidden="true">→</span></button></div>${renderSummary(null, "")}</div></div>`;
}

function renderConfirmation() {
  return `<div class="page-shell confirmation-page"><div class="confirm-mark" aria-hidden="true"><span>✓</span></div><p class="section-kicker">Demonstração</p><h1>Pedido simulado!</h1><p>Este é um exemplo da confirmação que o cliente receberá. Nenhum pedido foi enviado à pizzaria.</p><div class="demo-order-number">Pedido de exemplo <strong>#DEMO-1048</strong></div>${renderTimeline(0)}<div class="confirm-actions"><a class="button" href="#acompanhamento">Ver acompanhamento →</a><a class="button button-outline" href="#cardapio">Voltar ao cardápio</a></div></div>`;
}

function renderTimeline(active) {
  const steps = state.deliveryMode === "retirada" ? ["Confirmado", "Em preparo", "Pronto para retirada", "Retirado"] : ["Confirmado", "Em preparo", "Saiu para entrega", "Entregue"];
  return `<ol class="order-timeline">${steps.map((step, index) => `<li class="${index <= active ? "active" : ""}" ${index === active ? 'aria-current="step"' : ""}><span>${index < active ? "✓" : index + 1}</span><strong>${step}</strong></li>`).join("")}</ol>`;
}

function renderTracking() {
  const firstItem = state.cart[0];
  const product = firstItem ? byId[firstItem.id] : pizzas[0];
  const variant = firstItem ? `${firstItem.qty} × ${product.name} · ${productVariant(product, firstItem)}` : "Um item de exemplo";
  return `<div class="page-shell tracking-page"><a class="back-link" href="#inicio">‹ Voltar ao início</a><p class="section-kicker">Pedido de demonstração #DEMO-1048</p><h1>Acompanhe seu pedido</h1>${renderTimeline(1)}<div class="tracking-details"><div><span>Previsão ilustrativa</span><strong>35–45 min</strong><p>O tempo real dependerá da pizzaria e do endereço.</p></div><article><img src="${productImage(product)}" alt="${product.name}" /><div><h2>${product.name}</h2><p>${variant}</p><p>Estado de exemplo: em preparo</p></div></article></div><div class="confirm-actions"><a class="button" href="#cardapio">Ver cardápio →</a><a class="button button-outline" href="#confirmacao">Voltar à confirmação</a></div></div>`;
}

function renderPreparation() {
  const steps = [
    ["01", "A massa", "Fermentação natural lenta para uma base leve e aerada.", "process-dough"],
    ["02", "Os ingredientes", "Tomate, muçarela, manjericão e outros ingredientes selecionados.", "process-ingredients"],
    ["03", "O forno", "Calor intenso para uma borda dourada e cheia de sabor.", "process-oven"]
  ];
  return `<div class="page-shell preparation-page"><p class="section-kicker">Feito com tempo e calor</p><h1>Nosso preparo</h1><p class="page-lead">Pizzas artesanais que nascem da massa, dos ingredientes e do forno.</p><div class="process-grid">${steps.map(([number, title, description, className]) => `<article><div class="process-photo ${className}" role="img" aria-label="${title}"></div><div class="process-caption"><span>${number}</span><div><h2>${title}</h2><p>${description}</p></div></div></article>`).join("")}</div><a class="button" href="#cardapio">Ver o cardápio →</a></div>`;
}

function moveSelectionTrace(previous, selected) {
  if (!selected || reducedMotion.matches) return;
  const next = selected.getBoundingClientRect();
  if (previous && Math.abs(previous.bottom - next.bottom) < 4) {
    selected.style.setProperty("--trace-offset", `${previous.left + previous.width / 2 - next.left - next.width / 2}px`);
  }
  if (previous && selected.classList.contains("hero-thumb")) {
    selected.style.setProperty("--trace-rise", `${previous.top - next.top}px`);
  }
  selected.classList.add("trace-moving");
}

function render(action = "", trigger = null) {
  const whatsappPopover = document.querySelector("#whatsapp-popover");
  if (whatsappPopover) {
    whatsappPopover.hidden = true;
    document.querySelector('[data-action="whatsapp-demo"]').setAttribute("aria-expanded", "false");
  }
  const { page, id, query } = currentRoute();
  const routeKey = location.hash || "#inicio";
  const routeChanged = routeKey !== lastRenderedRoute;
  lastRenderedRoute = routeKey;
  const navBefore = routeChanged ? document.querySelector(".primary-nav .active") : null;
  const navRect = navBefore?.getBoundingClientRect();
  const navHref = navBefore?.getAttribute("href");
  const stepBefore = document.querySelector(".checkout-steps .current")?.getBoundingClientRect();
  const choiceBefore = trigger?.parentElement.querySelector('[aria-pressed="true"]')?.getBoundingClientRect();
  const main = document.querySelector("#conteudo");
  const previousScroll = action === "hero"
    ? Array.from(main.querySelectorAll(".home-menu-track"), (track) => track.scrollLeft)
    : [];
  if (routeChanged || action.startsWith("cart-")) renderHeader(page);
  if (routeChanged) {
    const currentNav = document.querySelector(".primary-nav .active");
    if (currentNav?.getAttribute("href") !== navHref) moveSelectionTrace(navRect, currentNav);
  }
  if (pendingCartFeedback) {
    document.querySelector(".header-cart")?.classList.add("cart-feedback");
    pendingCartFeedback = false;
  }
  const content = page === "inicio" ? renderHome()
    : page === "cardapio" ? renderCatalog()
    : page === "busca" ? renderCatalog(query.get("termo") || "")
    : ["pizza", "produto"].includes(page) ? renderDetail(id)
    : page === "sacola" ? renderCart()
    : page === "identificacao" ? renderIdentification()
    : page === "entrega" ? renderDelivery()
    : page === "pagamento" ? renderPayment()
    : page === "confirmacao" ? renderConfirmation()
    : page === "acompanhamento" ? renderTracking()
    : renderPreparation();
  if (revealObserver) main.querySelectorAll("[data-motion-key]").forEach((target) => revealObserver.unobserve(target));
  main.classList.remove("route-enter", "hero-switch", "cart-update", "detail-update", "delivery-update", "catalog-update");
  main.innerHTML = content;
  if (routeChanged) main.classList.add("route-enter");
  else if (action === "hero") main.classList.add("hero-switch");
  else if (["cart-increase", "cart-decrease", "cart-remove"].includes(action)) main.classList.add("cart-update");
  else if (["size", "crust", "detail-increase", "detail-decrease"].includes(action)) main.classList.add("detail-update");
  else if (action === "delivery-mode") main.classList.add("delivery-update");
  else if (["category", "pizza-style"].includes(action)) main.classList.add("catalog-update");
  if (routeChanged) moveSelectionTrace(stepBefore, main.querySelector(".checkout-steps .current"));
  if (trigger) {
    const selector = `[data-action="${action}"]`;
    if (["category", "pizza-style", "size", "crust", "delivery-mode", "hero"].includes(action)) {
      moveSelectionTrace(choiceBefore, main.querySelector(`${selector}[aria-pressed="true"]`));
    }
    if (action.startsWith("cart-") && action !== "cart-remove") {
      main.querySelector(`${selector}[data-index="${trigger.dataset.index}"]`)?.closest(".cart-item")?.classList.add("item-updated");
    }
  }
  if (action === "delivery-mode") announce(state.deliveryMode === "entrega" ? "Entrega em casa selecionada." : "Retirada na loja selecionada.");
  if (["category", "pizza-style"].includes(action)) {
    const count = main.querySelectorAll(".pizza-grid .pizza-card").length;
    announce(`${count} ${count === 1 ? "produto encontrado" : "produtos encontrados"}.`);
  }
  observeSections();
  document.title = `${["pizza", "produto"].includes(page) ? byId[id]?.name || "Produto" : page === "inicio" ? "Pizzas artesanais" : page.charAt(0).toUpperCase() + page.slice(1)} — Forno & Fatia`;
  main.querySelectorAll(".home-menu-track").forEach((carousel, index) => {
    if (previousScroll[index]) carousel.scrollLeft = previousScroll[index];
    carousel.addEventListener("scroll", () => syncCarouselControls(carousel), { passive: true });
    syncCarouselControls(carousel);
  });
}

function syncCarouselControls(carousel) {
  const controls = carousel.closest(".home-menu-row")?.querySelector(".home-menu-controls");
  if (!controls) return;
  const cards = carousel.querySelectorAll(".pizza-card");
  const canScroll = carousel.scrollWidth > carousel.clientWidth + 2;
  controls.classList.toggle("is-static", !canScroll);
  carousel.closest(".home-menu-row").classList.toggle("can-scroll", canScroll);
  const card = carousel.querySelector(".pizza-card");
  const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(carousel).gap || 0) : 1;
  const position = Math.min(cards.length, Math.round(carousel.scrollLeft / step) + 1);
  const counter = controls.querySelector(".carousel-position");
  const label = `${String(position).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
  if (counter.textContent !== label) counter.textContent = label;
  controls.querySelector('[data-action="carousel-prev"]').disabled = carousel.scrollLeft < 2;
  controls.querySelector('[data-action="carousel-next"]').disabled = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 2;
}

document.addEventListener("click", (event) => {
  const footerLink = event.target.closest("[data-footer-jump]");
  if (footerLink && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
    const section = document.getElementById(footerLink.hash.slice(1));
    if (section) {
      event.preventDefault();
      section.focus({ preventScroll: true });
      section.scrollIntoView({ block: "center" });
      return;
    }
  }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "whatsapp-demo") {
    const popover = document.querySelector("#whatsapp-popover");
    popover.hidden = !popover.hidden;
    button.setAttribute("aria-expanded", String(!popover.hidden));
    return;
  }
  if (action === "carousel-prev" || action === "carousel-next") {
    const carousel = document.getElementById(button.dataset.carousel);
    if (!carousel) return;
    carousel.scrollBy({ left: (action === "carousel-next" ? 1 : -1) * carousel.clientWidth, behavior: reducedMotion.matches ? "auto" : "smooth" });
    return;
  }
  if (action === "home-category") {
    state.category = button.dataset.category;
    state.pizzaStyle = "Todas";
    if (location.hash === "#cardapio") {
      render("category");
      window.scrollTo(0, 0);
      document.querySelector('.filter[aria-pressed="true"]')?.focus({ preventScroll: true });
    } else {
      navigate("cardapio");
    }
    return;
  }
  if (button.getAttribute("aria-pressed") === "true") return;
  if (action === "hero") state.heroIndex = Number(button.dataset.index);
  if (action === "category") state.category = button.dataset.category;
  if (action === "pizza-style") state.pizzaStyle = button.dataset.style;
  if (action === "reset-search") {
    state.category = "Todas";
    state.pizzaStyle = "Todas";
    if (location.hash === "#cardapio") {
      render("category");
      document.querySelector('.filter[aria-pressed="true"]')?.focus({ preventScroll: true });
    } else navigate("cardapio");
  }
  if (action === "size") state.detailSize = button.dataset.value;
  if (action === "crust") state.detailCrust = button.dataset.value;
  if (action === "detail-decrease") state.detailQty = Math.max(1, state.detailQty - 1);
  if (action === "detail-increase") state.detailQty = Math.min(20, state.detailQty + 1);
  if (action === "add-to-cart") {
    const id = button.dataset.id;
    const product = byId[id];
    if (!product) return;
    const size = isPizza(product) ? state.detailSize : "Único";
    const crust = isPizza(product) ? state.detailCrust : "Sem borda";
    const existing = state.cart.find((item) => item.id === id && item.size === size && item.crust === crust);
    if (existing) existing.qty = Math.min(20, existing.qty + state.detailQty);
    else state.cart.push({ id, size, crust, qty: state.detailQty });
    saveCart(); announce("Item adicionado à sacola de demonstração."); pendingCartFeedback = true; navigate("sacola");
  }
  if (action === "cart-increase" || action === "cart-decrease" || action === "cart-remove") {
    const index = Number(button.dataset.index);
    const item = state.cart[index];
    if (!item) return;
    if (action === "cart-remove") state.cart.splice(index, 1);
    if (action === "cart-increase") item.qty = Math.min(20, item.qty + 1);
    if (action === "cart-decrease") { item.qty -= 1; if (item.qty < 1) state.cart.splice(index, 1); }
    saveCart();
  }
  if (action === "delivery-mode") state.deliveryMode = button.dataset.value;
  if (action === "simulate-order") { state.demoOrder = true; navigate("confirmacao"); }
  if (!new Set(["add-to-cart", "reset-search", "simulate-order"]).has(action)) {
    const focusValue = button.dataset.category || button.dataset.style || button.dataset.value;
    const focusIndex = button.dataset.index;
    render(action, button);
    if (["hero", "category", "pizza-style", "size", "crust", "delivery-mode", "detail-increase", "detail-decrease", "cart-increase", "cart-decrease", "cart-remove"].includes(action)) {
      const attribute = action === "category" ? "category" : action === "pizza-style" ? "style" : action === "hero" || action.startsWith("cart-") ? "index" : "value";
      const selector = `[data-action="${action}"]${focusValue || focusIndex ? `[data-${attribute}="${focusValue || focusIndex}"]` : ""}`;
      (document.querySelector(selector) || document.querySelector('[data-action="cart-increase"], .empty-cart .button, .summary-card .button'))?.focus({ preventScroll: true });
    }
  }
});

document.addEventListener("input", (event) => {
  if (event.target.closest("#delivery-form") && event.target.name) state.address[event.target.name] = event.target.value;
  if (event.target.id === "footer-club-email") document.querySelector("#footer-club-status").textContent = "";
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "footer-club-form") {
    event.preventDefault();
    event.target.reset();
    document.querySelector("#footer-club-status").textContent = "Inscrição simulada. Nenhum e-mail foi enviado.";
    return;
  }
  if (event.target.id === "header-search") {
    event.preventDefault();
    const term = new FormData(event.target).get("termo").toString().trim();
    state.category = "Todas";
    state.pizzaStyle = "Todas";
    navigate(term ? `busca?termo=${encodeURIComponent(term)}` : "cardapio");
  }
  if (event.target.id === "delivery-form") {
    event.preventDefault();
    navigate("pagamento");
  }
});

window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });
window.addEventListener("resize", () => document.querySelectorAll(".home-menu-track").forEach(syncCarouselControls));
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#conteudo").focus();
});
renderWhatsApp();
render();
