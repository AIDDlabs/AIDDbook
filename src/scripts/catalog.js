const element = id => document.getElementById(id);
const groups = [...document.querySelectorAll('.documents tbody')];
const rows = [...document.querySelectorAll('.documents tr[data-area]')];
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
function filterCatalog() {
  const selected = { area: selectedFilter('area'), scope: selectedFilter('scope'), evolution: selectedFilter('evolution') };
  rows.forEach(row => {
    const matchesArea = selected.area === 'all' || row.dataset.area === selected.area;
    const matchesScope = selected.scope === 'all' || row.dataset.scope === selected.scope;
    const matchesEvolution = selected.evolution === 'all' || row.dataset.evolution.split(' ').includes(selected.evolution);
    row.hidden = !(matchesArea && matchesScope && matchesEvolution);
  });
  groups.forEach(group => {
    group.hidden = !group.querySelector('tr[data-area]:not([hidden])');
  });
  const visible = rows.filter(row => !row.hidden).length;
  element('count').textContent = visible + ' / ' + rows.length + ' documents';
  element('empty').hidden = visible > 0;
}
document.querySelectorAll('.filter-options').forEach(group => {
  const buttons = group.querySelectorAll('button');
  buttons.forEach(button => {
    button.onclick = () => {
      buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      filterCatalog();
    };
  });
});
filterCatalog();
