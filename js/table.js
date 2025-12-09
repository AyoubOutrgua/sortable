import {sortTableByColumn} from "./sort.js"

export function createHeader() {
  const fields = [
    "image","name","full-name","power-state","intelligence","strength",
    "speed","durability","combat","race","gender","height","weight",
    "place-of-birth","alignment"
  ];

  const tr = document.createElement("tr");
  tr.className = "firstline";

  fields.forEach((f, index) => {
    const td = document.createElement("td");
    td.textContent = f;

    if (f != "image") {
      td.setAttribute("data-sort-direction", "desc"); 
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

export function createHeroRow(hero) {
  const tr = document.createElement("tr");

  const cols = [
    hero.images.lg,
    hero.name,
    hero.biography.fullName,
    hero.powerstats.power,
    hero.powerstats.intelligence,
    hero.powerstats.strength,
    hero.powerstats.speed,
    hero.powerstats.durability,
    hero.powerstats.combat,
    hero.appearance.race,
    hero.appearance.gender,
    hero.appearance.height.join(", "),
    hero.appearance.weight.join(", "),
    hero.biography.placeOfBirth,
    hero.biography.alignment,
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

export function renderRows(table, heroes) {
  table.innerHTML = "";
  table.append(createHeader());
  heroes.forEach(hero => table.append(createHeroRow(hero)));
}
