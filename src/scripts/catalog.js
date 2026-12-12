const element = id => document.getElementById(id);
const rows = [...document.querySelectorAll('.documents tr[data-role]')];
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
function filterCatalog() {
  const role = selectedFilter('role');
  const evolution = selectedFilter('evolution');
  rows.forEach(row => {
    const matchesRole = role === 'all' || row.dataset.role === role;
    const matchesEvolution = evolution === 'all' || row.dataset.evolution === evolution;
    row.hidden = !(matchesRole && matchesEvolution);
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
