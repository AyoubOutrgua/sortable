
// fetch data
export async function fetchHeroes() {
    const res = await fetch(
        "https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json"
    );
    return res.json();
}

// create one line
export function lineHeroContent(hero) {
    let line = document.createElement("tr");
    let cols = [
        hero.images.lg, // .xs --> subject
        hero.name,
        hero.biography.fullName,
        hero.powerstats.power,
        hero.appearance.race,
        hero.appearance.gender,
        hero.appearance.height.join(", "),
        hero.appearance.weight.join(", "),
        hero.biography.placeOfBirth,
        hero.biography.alignment,
    ];

    cols.forEach((c, i) => {
        let col = document.createElement("td");
        if (i === 0) {
            let img = document.createElement("img");
            img.src = c;
            img.className = "image";
            col.appendChild(img);
        } else {
            col.textContent = c;
        }
        line.append(col);
    });

    return line;
}

//
export function firstLine() {
    let firstLine = document.createElement("tr");
    firstLine.className = "firstline";

    let image = document.createElement("td");
    let name = document.createElement("td");
    let fullName = document.createElement("td");
    let powerstat = document.createElement("td");
    let race = document.createElement("td");
    let gender = document.createElement("td");
    let height = document.createElement("td");
    let wheigth = document.createElement("td");
    let placeOfBirth = document.createElement("td");
    let alignment = document.createElement("td");
    image.textContent = `image`;
    name.textContent = "name";
    fullName.textContent = "full-name";
    powerstat.textContent = "power-state";
    race.textContent = "race";
    gender.textContent = "gender";
    height.textContent = "height";
    wheigth.textContent = "wheigth";
    placeOfBirth.textContent = "place-of-birth";
    alignment.textContent = "alignment";
    firstLine.append(
        image,
        name,
        fullName,
        powerstat,
        race,
        gender,
        height,
        wheigth,
        placeOfBirth,
        alignment
    );
    return firstLine;
}


export function showtotalpages(sel, all) {
    let total = all / sel
    let totalPages = document.getElementById('allPages')
    totalPages.textContent = Math.floor(total)
}



