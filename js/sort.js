export function sortTableByColumn(table, columnIndex, direction) {
  let tbody = table.querySelector("tbody");
  if (!tbody) {
    tbody = document.createElement("tbody");
    const rows = Array.from(table.querySelectorAll("tr")).slice(1);
    rows.forEach(r => tbody.appendChild(r));
    table.appendChild(tbody);
  }

  const rows = Array.from(tbody.querySelectorAll("tr"));

  const compare = (a, b) => {
    const cellA = a.children[columnIndex]?.textContent.trim() || "";
    const cellB = b.children[columnIndex]?.textContent.trim() || "";

    const valA = parseFloat(cellA);
    const valB = parseFloat(cellB);

    const isNumA = !isNaN(valA);
    const isNumB = !isNaN(valB);

    if (isNumA && isNumB) {
      return direction === "asc" ? valA - valB : valB - valA;
    } else {
      return direction === "asc"
        ? cellA.localeCompare(cellB)
        : cellB.localeCompare(cellA);
    }
  };

  rows.sort(compare);
  rows.forEach(row => tbody.appendChild(row));
}
