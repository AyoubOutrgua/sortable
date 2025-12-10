import { renderRows } from "./table.js";
import { updateTotalPages, updateCurrentPage } from "./pagination.js";
import { filterHeroes } from "./search.js";

export function fetchHeroes() {
  return fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json"
  ).then(res => res.json());
}

// main function
export function fetchdata() {
  const table = document.getElementById("table-heros");

  fetchHeroes().then(heroes => {
    let page = 1;
    let index = 0;

    function pageSize() {
      const val = document.getElementById("select").value;
      return val === "all" ? heroes.length : Number(val);
    }

    function renderPage() {
      const size = pageSize();
      const slice = heroes.slice(index, index + size);
      renderRows(table, slice);
      updateTotalPages(size, heroes.length);
      updateCurrentPage(page);
    }

    renderPage();

    document.getElementById("next").addEventListener("click", () => {
      const size = pageSize();
      if (index + size < heroes.length) {
        index += size;
        page += 1;
        renderPage();
      }
    });

    document.getElementById("prev").addEventListener("click", () => {
      const size = pageSize();
      if (index - size >= 0) {
        index -= size;
        page -= 1;
        renderPage();
      }
    });

    document.getElementById("select").addEventListener("change", () => {
      index = 0;
      page = 1;
      renderPage();
    });

    document.getElementById("search-box").addEventListener("input", () => {
      const text = document.getElementById("search-box").value;
      const filtered = filterHeroes(heroes, text);
      renderRows(table, filtered);
      updateTotalPages(pageSize(), filtered.length);
    });
  });
}
