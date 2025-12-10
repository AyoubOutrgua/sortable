import { renderRows } from "./table.js";
import { updateTotalPages, updateCurrentPage } from "./pagination.js";
import { filterHeroes } from "./search.js";

export async function fetchHeroes() {
  const res = await fetch(
    "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json"
  );
  return res.json();
}

// main function
export async function fetchdata() {
  const heroes = await fetchHeroes();
  const table = document.getElementById("table-heros");

  let page = 1;
  let index = 0;

  // retuen the select option (represent the currect page where in)
  function pageSize() {
    const val = document.getElementById("select").value;
    return val === "all" ? heroes.length : Number(val);
  }

 // render the official page 
  function renderPage() {
    const size = pageSize();
    const slice = heroes.slice(index, index + size);
    renderRows(table, slice);
    updateTotalPages(size, heroes.length);
    updateCurrentPage(page);
  }

  renderPage();

  // next page
  document.getElementById("next").addEventListener("click", () => {
    const size = pageSize();
    if (index + size < heroes.length) {
      index += size;
      page += 1;
      renderPage();
    }
  });

  // previous page
  document.getElementById("prev").addEventListener("click", () => {
    const size = pageSize();
    if (index - size >= 0) {
      index -= size;
      page -= 1;
      renderPage();
    }
  });
  
  // select change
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
}
