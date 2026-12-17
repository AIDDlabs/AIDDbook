const element = id => document.getElementById(id);
const rows = [...document.querySelectorAll('.documents tr[data-area]')];
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
function filterCatalog() {
  const area = selectedFilter('area');
  const scope = selectedFilter('scope');
  const evolution = selectedFilter('evolution');
  rows.forEach(row => {
    const matchesArea = area === 'all' || row.dataset.area.split(' ').includes(area);
    const matchesEvolution = evolution === 'all' || row.dataset.evolution.split(' ').includes(evolution);
    const matchesScope = scope === 'all' || row.dataset.scope === scope;
    row.hidden = !(matchesArea && matchesScope && matchesEvolution);
    row.querySelectorAll('[data-variant]').forEach(variant => {
      variant.hidden = evolution !== 'all' && variant.getAttribute('data-variant') !== evolution;
    });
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
