async function fetchHeroes() {
    const res = await fetch("https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json");
    return res.json();
}