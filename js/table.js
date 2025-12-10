import { sortTableByColumn } from "./sort.js"

// this is the header table represent the name of each column and handle sorting on click event
export function renderRows(table, heroes) {
  table.innerHTML = "";
  table.append(createHeader());
  heroes.forEach(hero => table.append(createHeroRow(hero)));
}

// helper function used to setup the header table and listen to click event
export function createHeader() {
  const fields = [
    "image", "name", "full-name", "intelligence", "strength",
    "speed", "durability", "power", "combat", "race", "gender", "height", "weight",
    "place-of-birth", "alignment"
  ];

  const tr = document.createElement("tr");
  tr.className = "firstline";

  fields.forEach((f, index) => {
    const td = document.createElement("td");
    td.textContent = f;

    if (f != "image") {
      td.setAttribute("data-sort-direction", "asc");
      td.style.cursor = "pointer";

      td.onclick = () => {
        const table = td.closest("table");
        const direction = td.getAttribute("data-sort-direction");
        sortTableByColumn(table, index, direction);
        td.setAttribute("data-sort-direction", direction === "asc" ? "desc" : "asc");
      };
    }

    tr.append(td);
  });

  return tr;
}

// this is a helper function used to create tr row for a table that will be appeded to the table later
export function createHeroRow(hero) {
  const tr = document.createElement("tr");

  let weight = hero.appearance.weight[1]
    

  let height = hero.appearance.height[1]
    

  const cols = [
    hero.images.xs || "-",
    hero.name || "-",
    hero.biography.fullName || "-",
    hero.powerstats.intelligence || "-",
    hero.powerstats.strength || "-",
    hero.powerstats.speed || "-",
    hero.powerstats.durability || "-",
    hero.powerstats.power || "-",
    hero.powerstats.combat || "-",
    hero.appearance.race || "-",
    hero.appearance.gender || "-",
    height ,
    weight ,
    hero.biography.placeOfBirth || "-",
    hero.biography.alignment || "-",
  ];

  cols.forEach((value, index) => {
    const td = document.createElement("td");

    if (index === 0) {
      const img = document.createElement("img");
      img.src = value;
      img.className = "image";
      td.appendChild(img);
    } else {
      td.textContent = value;
    }
    tr.append(td);
  });

  return tr;
}

