const searchInput = document.querySelector(".search-input");
const grid = document.querySelector(".grid");
const emptyMessage = grid?.querySelector(".search-empty");

if (searchInput && grid && emptyMessage) {
  const cards = [...grid.querySelectorAll(".card")];
  const sortSelect = document.querySelector(".sort select");

  const getYear = (card) => {
    const year = card.querySelector("p")?.textContent.match(/\b(?:19|20)\d{2}\b/);
    return Number(year?.[0] ?? 0);
  };

  const editionVariants = new Map([
    ["Adidas Trionda", { group: "trionda", order: 0 }],
    ["Adidas Trionda Final", { group: "trionda", order: 1 }],
    ["Adidas Telstar 18", { group: "telstar18", order: 0 }],
    ["Adidas Telstar 18 Mechta", { group: "telstar18", order: 1 }],
    ["Adidas Brazuca", { group: "brazuca", order: 0 }],
    ["Adidas Brazuca Final Rio", { group: "brazuca", order: 1 }],
    ["Adidas Jabulani", { group: "jabulani", order: 0 }],
    ["Adidas Jo'bulani", { group: "jabulani", order: 1 }],
    ["Adidas +Teamgeist", { group: "teamgeist", order: 0 }],
    ["Adidas +Teamgeist Berlin", { group: "teamgeist", order: 1 }],
    ["Adidas Al Rihla", { group: "al-rihla", order: 0 }],
    ["Adidas Al Hilm", { group: "al-rihla", order: 1 }],
  ]);

  const compareEditionVariants = (firstName, secondName, newestFirst) => {
    const firstEdition = editionVariants.get(firstName);
    const secondEdition = editionVariants.get(secondName);
    if (!firstEdition || !secondEdition || firstEdition.group !== secondEdition.group) return 0;

    return newestFirst
      ? secondEdition.order - firstEdition.order
      : firstEdition.order - secondEdition.order;
  };

  const sortCards = () => {
    const sortedCards = [...cards].sort((firstCard, secondCard) => {
      const firstName = firstCard.querySelector("h3")?.textContent.trim() ?? "";
      const secondName = secondCard.querySelector("h3")?.textContent.trim() ?? "";
      const nameOrder = firstName.localeCompare(secondName, undefined, { sensitivity: "base" });
      const yearOrder = getYear(firstCard) - getYear(secondCard);

      switch (sortSelect?.value) {
        case "name-desc":
          return -nameOrder;
        case "year-desc":
          return -yearOrder || compareEditionVariants(firstName, secondName, true) || nameOrder;
        case "year-asc":
          return yearOrder || compareEditionVariants(firstName, secondName, false) || nameOrder;
        default:
          return nameOrder;
      }
    });

    sortedCards.forEach((card) => grid.append(card));
  };

  sortSelect?.addEventListener("change", sortCards);
  sortCards();

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = card.textContent.toLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    emptyMessage.hidden = visibleCount > 0;
  });
}