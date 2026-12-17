const element = id => document.getElementById(id);
const rows = [...document.querySelectorAll('.documents tr[data-variants]')].map(row => ({
  row,
  variants: JSON.parse(row.dataset.variants),
  labels: row.querySelectorAll('[data-variant-index]'),
}));
function selectedFilter(id) {
  return element(id).querySelector('[aria-pressed="true"]').value;
}
function filterCatalog() {
  const area = selectedFilter('area');
  const scope = selectedFilter('scope');
  const evolution = selectedFilter('evolution');
  for (const { row, variants, labels } of rows) {
    const matchesArea = area === 'all' || row.dataset.area.split(' ').includes(area);
    const matches = variants.map(variant =>
      (scope === 'all' || variant.scope === scope) &&
      (evolution === 'all' || variant.evolution === evolution)
    );
    row.hidden = !(matchesArea && matches.includes(true));
    for (const label of labels) {
      label.hidden = !matches[Number(label.dataset.variantIndex)];
    }
  }
  const visible = rows.filter(({ row }) => !row.hidden).length;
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
