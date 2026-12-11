const element = id => document.getElementById(id);
const rows = [...document.querySelectorAll('#document-types tbody tr')];
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
function filterCatalog() {
  const selected = { scope: selectedFilter('scope'), evolution: selectedFilter('evolution') };
  rows.forEach(row => {
    const matchesScope = selected.scope === 'all' || row.dataset.scope === selected.scope;
    const matchesEvolution = selected.evolution === 'all' || row.dataset.evolution.split(' ').includes(selected.evolution);
    row.hidden = !(matchesScope && matchesEvolution);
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
