export function updateTotalPages(pageSize, total) {
  const el = document.getElementById("allPages");
  el.textContent = Math.ceil(total / pageSize);
}

export function updateCurrentPage(page) {
  document.getElementById("curentPage").textContent = page;
}
