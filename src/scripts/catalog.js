const element = id => document.getElementById(id);
const filters = ['area', 'scope', 'use'];
const rows = [...document.querySelectorAll('.documents tr[data-scope]')];
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
function filterCatalog() {
  for (const row of rows) {
    row.hidden = !filters.every(id => ['all', ...row.dataset[id].split(' ')].includes(selectedFilter(id)));
  }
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
