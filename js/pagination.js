// represent the number of pages can switch between them depend on select option
export function updateTotalPages(pageSize, total) {
  const el = document.getElementById("allPages");
  el.textContent = Math.ceil(total / pageSize);
}

// represent the currect page where in
export function updateCurrentPage(page) {
  document.getElementById("curentPage").textContent = page;
}
