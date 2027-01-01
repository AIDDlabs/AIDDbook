const element = (id) => document.getElementById(id);
const filters = ['area', 'group'];
const profiles = [...element('profile').querySelectorAll('button')].map((button) => button.value).slice(1);
const rows = [...document.querySelectorAll('.documents tr[data-group]')];
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
// A profile contains the documents of the profiles before it.
function isInProfile(row) {
  const selected = selectedFilter('profile');
  return selected === 'all' || profiles.indexOf(row.dataset.profile) <= profiles.indexOf(selected);
}
function filterCatalog() {
  for (const row of rows) {
    row.hidden = !isInProfile(row) || !filters.every((id) => ['all', row.dataset[id]].includes(selectedFilter(id)));
  }
  const visible = rows.filter((row) => !row.hidden).length;
  element('count').textContent = visible + ' / ' + rows.length + ' documents';
  element('empty').hidden = visible > 0;
}
document.querySelectorAll('.filter-options').forEach((group) => {
  const buttons = group.querySelectorAll('button');
  buttons.forEach((button) => {
    button.onclick = () => {
      buttons.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
      filterCatalog();
    };
  });
});
filterCatalog();
