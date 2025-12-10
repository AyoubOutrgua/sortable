// sort table on click 
export function sortTableByColumn(table, columnIndex, direction) {
  let tbody = table.querySelector("tbody");
  if (!tbody) {
    // excluding the header table by using tbody for all tr's
    tbody = document.createElement("tbody");
    const rows = Array.from(table.querySelectorAll("tr")).slice(1);
    rows.forEach(r => tbody.appendChild(r));
    table.appendChild(tbody);
  }

  const rows = Array.from(tbody.querySelectorAll("tr"));

  const compare = (a, b) => {
    let cellA = a.children[columnIndex]?.textContent.trim() || "";
    let cellB = b.children[columnIndex]?.textContent.trim() || "";


    let valA = parseFloat(cellA);
    let valB = parseFloat(cellB);

    const isNumA = !isNaN(valA);
    const isNumB = !isNaN(valB);


    console.log(cellA);
    

    if (valA === 0 || cellA==="-" || cellA==="") return 1
    if (valB === 0 || cellB==="-" || cellB==="") return -1
   
    if (isNumA ) {
       let newcellA = cellA.split(" ")
      if (newcellA[newcellA.length-1] === "meters"){
        valA *= 100
      }
       if (newcellA[newcellA.length-1] === "tons"){
        valA *= 1000
      }
      if (newcellA[newcellA.length-1] === "lb"){
        valA *= 0.45359237
      }
    }
    if (isNumB ) {
      let newcellB = cellB.split(" ")
      if (newcellB[newcellB.length-1] === "meters"){
        valB *= 100
      }
      if (newcellB[newcellB.length-1] === "tons"){
        valB *= 1000
      }
      if (newcellB[newcellB.length-1] === "lb"){
        valB *= 0.45359237
      }
    }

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
