export function filterHeroes(heroes, text) {
  return heroes.filter(h =>
    h.name.toLowerCase().includes(text.toLowerCase())
  );
}
