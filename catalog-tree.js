export const compareLabels = (a, b) => a.localeCompare(b, 'it', { numeric: true, sensitivity: 'base' });
export const catalogSearchKey = value => String(value ?? '').toLocaleLowerCase('it').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function categoryTree(categories) {
  const byId = new Map(categories.map(category => [category.id, category]));
  const paths = new Map();
  function path(id) {
    if (paths.has(id)) return paths.get(id);
    const chain = [];
    const seen = new Set();
    while (byId.has(id) && !seen.has(id)) {
      seen.add(id);
      const category = byId.get(id);
      chain.unshift(category);
      id = category.parentId;
    }
    const last = chain.at(-1);
    if (last) paths.set(last.id, chain);
    return chain;
  }
  const label = id => path(id).map(category => category.name).join(' / ');
  const ordered = [...categories].sort((a, b) => compareLabels(label(a.id), label(b.id)));
  return { byId, path, label, ordered, contains: (id, parent) => path(id).some(category => category.id === parent) };
}
