import { renderRows } from "./table.js";
import { updateTotalPages, updateCurrentPage } from "./pagination.js";
import { filterHeroes } from "./search.js";

export async function fetchHeroes() {
  const res = await fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json"
  );
  return res.json();
}

export async function fetchdata() {
  const heroes = await fetchHeroes();
  const table = document.getElementById("table-heros");

  let page = 1;
  let index = 0;

  // Détermine la taille de page
  function pageSize() {
    const val = document.getElementById("select").value;
    return val === "all" ? heroes.length : Number(val);
  }

  // Affiche les héros pour la page courante
  function renderPage() {
    const size = pageSize();
    const slice = heroes.slice(index, index + size);
    renderRows(table, slice);
    updateTotalPages(size, heroes.length);
    updateCurrentPage(page);
  }

  renderPage();

  // Bouton "next"
  document.getElementById("next").addEventListener("click", () => {
    const size = pageSize();
    if (index + size < heroes.length) {
      index += size;
      page += 1;
      renderPage();
    }
  });

  // Bouton "prev"
  document.getElementById("prev").addEventListener("click", () => {
    const size = pageSize();
    if (index - size >= 0) {
      index -= size;
      page -= 1;
      renderPage();
    }
  });

  // Changement du select
  document.getElementById("select").addEventListener("change", () => {
    index = 0;
    page = 1;
    renderPage();
  });

  // Recherche
  document.getElementById("search-box").addEventListener("input", () => {
    const text = document.getElementById("search-box").value;
    const filtered = filterHeroes(heroes, text);
    renderRows(table, filtered);
    updateTotalPages(pageSize(), filtered.length);
  });
}
