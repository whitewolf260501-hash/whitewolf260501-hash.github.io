const controls = document.querySelector('#filtros');
const cards = [...document.querySelectorAll('.card')];
const search = document.querySelector('#buscar');
const category = document.querySelector('#categoria');
const technology = document.querySelector('#tecnologia');
const result = document.querySelector('#resultado');
const normalize = (value) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const records = cards.map((card) => ({
  card,
  category: card.dataset.category,
  technologies: [...card.querySelectorAll('.tags li')].map((tag) => tag.textContent),
  text: normalize(card.textContent),
}));
function populate(select, values) {
  [...new Set(values)].sort((a,b) => a.localeCompare(b,'es')).forEach((value) => {
    select.add(new Option(value, value));
  });
}
function filter() {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const record of records) {
    const matches = terms.every((term) => record.text.includes(term)) &&
      (!category.value || record.category === category.value) &&
      (!technology.value || record.technologies.includes(technology.value));
    record.card.hidden = !matches;
    visible += Number(matches);
  }
  result.textContent = visible === 0 ? 'Sin coincidencias. Prueba otros filtros.' :
    visible === 1 ? '1 proyecto' : visible + ' proyectos';
}
populate(category, records.map((project) => project.category));
populate(technology, records.flatMap((project) => project.technologies));
controls.hidden = false;
controls.addEventListener('input', filter);
controls.addEventListener('submit', (event) => event.preventDefault());
filter();
