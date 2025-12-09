import { lineHeroContent, fetchHeroes, firstLine, showtotalpages } from './help.js'


const heroes = await fetchHeroes();
// main function , it fetch, create table and reder the full data
export let fetchdata = async () => {
  const table = document.getElementById("table-heros");
  table.append(firstLine());

  let listener = document.getElementById('select')
  let index = 0
  heroes.slice(index, index + 20).forEach(hero => {
    table.append(lineHeroContent(hero));
  })
  index += 20

  let page = 1
  let currentPage = document.getElementById('curentPage')
  currentPage.textContent = page
  showtotalpages(20, heroes.length)

  /// pagination 
  // let selectVal = Number(listener.value)
  document.getElementById("next").addEventListener('click', () => {
    let selectVal = Number(document.getElementById('select').value)
    if (index + selectVal <= heroes.length) {
      table.innerHTML = ''
      table.append(firstLine())
      heroes.slice(index, index + selectVal).forEach(hero => {
        table.append(lineHeroContent(hero));
      })
      page += 1
      currentPage.textContent = page
      index += selectVal
    } else if (index < heroes.length) {
      table.innerHTML = ''
      table.append(firstLine())
      heroes.slice(index).forEach(hero => {
        table.append(lineHeroContent(hero));
      })
      page += 1
      currentPage.textContent = page
      index += selectVal
    }
  })

  document.getElementById("prev").addEventListener('click', () => {
    let selectVal = Number(document.getElementById('select').value)
    if (index > selectVal) {
      index -= selectVal
      table.innerHTML = ''
      table.append(firstLine())
      heroes.slice(index - selectVal, index).forEach(hero => {
        table.append(lineHeroContent(hero));
      })
      page -= 1
      currentPage.textContent = page
    }
  })

  // search
  document.getElementById("search-box").addEventListener('input', () => {
    let textSearch = document.getElementById("search-box").value
    table.innerHTML = ''
    table.append(firstLine())
    let counter = 1
    heroes.forEach(hero => {
      if (hero.name.includes(textSearch)) {
        table.append(lineHeroContent(hero));
        counter += 1
      }
    })
    let selectVal = Number(document.getElementById('select').value)
    showtotalpages(selectVal, counter)
  })


  /// select 
  listener.addEventListener('change', () => {
    page = 1
    currentPage.textContent = page
    switch (listener.value) {
      case '20':
        table.innerHTML = ''
        table.append(firstLine())
        heroes.slice(0, 20).forEach(hero => {
          table.append(lineHeroContent(hero));
        })
        showtotalpages(20, heroes.length)
        index = 20
        break
      case '50':
        table.innerHTML = ''
        table.append(firstLine())
        heroes.slice(0, 50).forEach(hero => {
          table.append(lineHeroContent(hero));
        })
        showtotalpages(50, heroes.length)
        index = 50
        break;
      case '100':
        table.innerHTML = ''
        table.append(firstLine())
        heroes.slice(0, 100).forEach(hero => {
          table.append(lineHeroContent(hero));
        })
        showtotalpages(100, heroes.length)
        index = 100
        break;
      case 'all':
        table.innerHTML = ''
        table.append(firstLine())
        heroes.forEach(hero => {
          table.append(lineHeroContent(hero));
        })
        showtotalpages(heroes.length, heroes.length)
        index = 0
        break;
    }
  })
};