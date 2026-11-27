const pageOrder = [
  "inicio", "cardapio", "busca", "detalhes", "sacola", "identificacao",
  "entrega", "pagamento", "confirmacao", "acompanhamento", "preparo"
];

const area = (label, target, x, y, w, h) => ({ label, target, x, y, w, h });

const pages = {
  inicio: {
    title: "Início", image: "inicio-rascunho.png", draft: true,
    areas: [
      area("Ver a pizza Margherita", "detalhes", 27, 20, 50, 55),
      area("Adicionar pizza e ver a sacola", "sacola", 15, 85, 19, 10),
      area("Ver o cardápio", "cardapio", 84, 20, 11, 41)
    ]
  },
  cardapio: {
    title: "Cardápio", image: "cardapio-rascunho.png", draft: true,
    areas: [
      area("Abrir Margherita", "detalhes", 3, 28, 30, 27),
      area("Abrir Pepperoni", "detalhes", 34, 28, 31, 27),
      area("Abrir Quatro Queijos", "detalhes", 66, 28, 31, 27),
      area("Abrir Calabresa", "detalhes", 3, 63, 30, 28),
      area("Abrir Portuguesa", "detalhes", 34, 63, 31, 28),
      area("Abrir Vegetariana", "detalhes", 66, 63, 31, 28),
      area("Adicionar Margherita à sacola", "sacola", 22, 55, 11, 7),
      area("Adicionar Pepperoni à sacola", "sacola", 55, 55, 11, 7),
      area("Adicionar Quatro Queijos à sacola", "sacola", 87, 55, 10, 7),
      area("Adicionar Calabresa à sacola", "sacola", 22, 91, 11, 7),
      area("Adicionar Portuguesa à sacola", "sacola", 55, 91, 11, 7),
      area("Adicionar Vegetariana à sacola", "sacola", 87, 91, 10, 7)
    ]
  },
  busca: {
    title: "Busca", image: "busca-resultados.png",
    areas: [
      area("Abrir resultado Margherita", "detalhes", 3, 40, 23, 44),
      area("Abrir resultado Margherita Especial", "detalhes", 27, 40, 23, 44),
      area("Abrir resultado Margherita Diavola", "detalhes", 51, 40, 23, 44),
      area("Abrir resultado Margherita Vegana", "detalhes", 75, 40, 23, 44),
      area("Adicionar pizza à sacola", "sacola", 13, 85, 13, 8),
      area("Adicionar pizza à sacola", "sacola", 36, 85, 13, 8),
      area("Adicionar pizza à sacola", "sacola", 61, 85, 13, 8),
      area("Adicionar pizza à sacola", "sacola", 84, 85, 13, 8)
    ]
  },
  detalhes: {
    title: "Detalhes da pizza", image: "detalhes-pizza-aprovado.png",
    areas: [
      area("Voltar ao cardápio", "cardapio", 4, 13, 22, 8),
      area("Adicionar à sacola", "sacola", 6, 83, 27, 10)
    ]
  },
  sacola: {
    title: "Sacola", image: "sacola-rascunho.png", draft: true,
    areas: [area("Finalizar pedido", "identificacao", 65, 75, 31, 12)]
  },
  identificacao: {
    title: "Identificação", image: "identificacao.png",
    areas: [
      area("Continuar como visitante", "entrega", 38, 83, 30, 12)
    ]
  },
  entrega: {
    title: "Entrega ou retirada", image: "entrega-variacao-4-fotos-pequenas.png",
    areas: [area("Continuar para pagamento", "pagamento", 66, 79, 29, 10)]
  },
  pagamento: {
    title: "Pagamento", image: "pagamento.png",
    areas: [
      area("Voltar para entrega", "entrega", 4, 13, 12, 7),
      area("Simular confirmação do pedido", "confirmacao", 31, 87, 34, 11)
    ]
  },
  confirmacao: {
    title: "Confirmação", image: "confirmacao.png",
    areas: [
      area("Acompanhar pedido", "acompanhamento", 25, 84, 26, 10),
      area("Voltar ao cardápio", "cardapio", 52, 84, 25, 10)
    ]
  },
  acompanhamento: {
    title: "Acompanhamento", image: "acompanhamento.png",
    areas: [
      area("Ver o cardápio", "cardapio", 28, 85, 23, 11),
      area("Ver confirmação do pedido", "confirmacao", 52, 85, 23, 11)
    ]
  },
  preparo: {
    title: "Nosso preparo", image: "nosso-preparo.png",
    areas: [area("Ver o cardápio", "cardapio", 39, 88, 23, 11)]
  }
};

const headerAreas = [
  area("Ir para o início", "inicio", 4, 1, 23, 10),
  area("Ir para o início", "inicio", 31, 1, 7, 7),
  area("Ir para o cardápio", "cardapio", 38, 1, 9, 7),
  area("Conhecer nosso preparo", "preparo", 47, 1, 13, 7),
  area("Buscar pizzas", "busca", 65, 1, 18, 8),
  area("Abrir sacola", "sacola", 85, 1, 13, 8)
];

const image = document.querySelector("#screen-image");
const hotspots = document.querySelector("#hotspots");
const select = document.querySelector("#screen-select");
const note = document.querySelector("#bar-note");
const paymentDemo = document.querySelector("#payment-demo");
const prev = document.querySelector("#prev-screen");
const next = document.querySelector("#next-screen");

for (const key of pageOrder) {
  const option = document.createElement("option");
  option.value = key;
  option.textContent = pages[key].title + (pages[key].draft ? " · rascunho" : "");
  select.append(option);
}

function currentKey() {
  const key = location.hash.slice(1);
  return pages[key] ? key : "inicio";
}

function render() {
  const key = currentKey();
  const page = pages[key];
  const index = pageOrder.indexOf(key);

  image.src = "./designs/" + page.image;
  image.alt = "Conceito visual da tela " + page.title + " do Forno & Fatia";
  document.title = page.title + " — Forno & Fatia";
  select.value = key;
  prev.disabled = index === 0;
  next.disabled = index === pageOrder.length - 1;
  note.textContent = page.draft
    ? "Rascunho visual. Pedidos e preços são ilustrativos."
    : "Navegação simulada. Pedidos e preços são ilustrativos.";
  paymentDemo.hidden = key !== "pagamento";

  hotspots.replaceChildren();
  for (const item of [...headerAreas, ...page.areas]) {
    if (item.target === key) continue;
    const link = document.createElement("a");
    link.className = "hotspot";
    link.href = "#" + item.target;
    link.setAttribute("aria-label", item.label);
    link.title = item.label;
    link.style.left = item.x + "%";
    link.style.top = item.y + "%";
    link.style.width = item.w + "%";
    link.style.height = item.h + "%";
    hotspots.append(link);
  }
}

select.addEventListener("change", () => { location.hash = select.value; });
prev.addEventListener("click", () => { location.hash = pageOrder[pageOrder.indexOf(currentKey()) - 1]; });
next.addEventListener("click", () => { location.hash = pageOrder[pageOrder.indexOf(currentKey()) + 1]; });
window.addEventListener("hashchange", render);
render();
