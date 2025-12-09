// Fonction de tri
export function sortTableByColumn(table, columnIndex, direction) {
  let tbody = table.querySelector("tbody");
  if (!tbody) {
    tbody = document.createElement("tbody");
    // Déplacer toutes les lignes existantes sauf le header dans tbody
    const rows = Array.from(table.querySelectorAll("tr")).slice(1);
    rows.forEach(r => tbody.appendChild(r));
    table.appendChild(tbody);
  }

  const rows = Array.from(tbody.querySelectorAll("tr"));

  const compare = (a, b) => {
    const cellA = a.children[columnIndex]?.textContent.trim() || "";
    const cellB = b.children[columnIndex]?.textContent.trim() || "";

    const valA = parseValue(cellA);
    const valB = parseValue(cellB);

    if (valA === null && valB === null) return 0;
    if (valA === null) return 1;
    if (valB === null) return -1;

    if (valA < valB) return direction === "asc" ? -1 : 1;
    if (valA > valB) return direction === "asc" ? 1 : -1;
    return 0;
  };

  rows.sort(compare);

  // Réattacher toutes les lignes triées
  rows.forEach(row => tbody.appendChild(row));
}

// Convertit texte/valeur numérique
function parseValue(value) {
  if (!value) return null;
  const num = parseFloat(value.replace(/[^\d.-]/g, ""));
  return isNaN(num) ? value.toLowerCase() : num;
}
