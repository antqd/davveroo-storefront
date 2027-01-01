import { catalogSearchKey, categoryTree, compareLabels } from './catalog-tree.js';

const keyFor = value => String(value).trim().normalize('NFC').toLocaleLowerCase('it');
const variantLabel = ({ options }) => options.map(({ label, value }) => label + ' ' + value).join(' · ');
const groupKey = label => 'f:' + keyFor(label);

export { variantLabel };

export function offers(product) {
  if (!product.usesVariants) return [{ price: product.price, stock: product.stock, options: [] }];
  return product.variants.filter(variant => variant.active).map(variant => ({
    ...variant, price: variant.price ?? product.price,
  }));
}

export function shownPrice(product, selections = offers(product)) {
  const available = selections.filter(variant => variant.stock > 0);
  const candidates = available.length ? available : selections;
  const prices = candidates.map(({ price }) => price);
  return { value: prices.length ? Math.min(...prices) : product.price, range: new Set(prices).size > 1 };
}

function addFacet(map, label, values) {
  const key = groupKey(label);
  if (!map.has(key)) map.set(key, { name: label, values: new Map() });
  for (const value of values) {
    const selection = keyFor(value);
    if (!map.get(key).values.has(selection)) map.get(key).values.set(selection, value);
  }
}

function productFacets(product) {
  const map = new Map();
  if (product.brand) addFacet(map, 'Marchio', [product.brand]);
  if (product.audiences?.length) addFacet(map, 'Pubblico', product.audiences);
  for (const item of product.attributes ?? []) addFacet(map, item.label, item.values);
  return map;
}

function amount(value) {
  if (!/^\d{1,5}(?:[.,]\d{1,2})?$/.test(value ?? '')) return null;
  return Math.round(Number(value.replace(',', '.')) * 100);
}

function selection(params) {
  const selected = new Map();
  for (const [key, value] of params) {
    if (!key.startsWith('f:') || key.length > 62 || !value || value.length > 120) continue;
    if (!selected.has(key)) selected.set(key, new Set());
    selected.get(key).add(keyFor(value));
  }
  return selected;
}

function matches(entry, selected, omit) {
  for (const [key, active] of selected) {
    if (key === omit) continue;
    const values = entry.facets.get(key)?.values;
    if (!values || ![...active].some(value => values.has(value))) return false;
  }
  return true;
}

function categoryId(product, tree) {
  if (tree.byId.has(product.categoryId)) return product.categoryId;
  const matches = tree.ordered.filter(category => keyFor(category.name) === keyFor(product.category));
  return matches.length === 1 ? matches[0].id : null;
}

function searchable(product, path, entries) {
  const own = [product.name, product.category, product.description, product.seller?.name, product.sku, ...path.map(item => item.name)];
  const additions = entries.flatMap(entry => [...entry.facets.values()].flatMap(({ name, values }) => [name, ...values.values()]));
  return catalogSearchKey([...own, ...additions, ...(product.variants ?? []).map(variant => variant.sku)].join(' '));
}

export function catalogView(products, categories, params) {
  const tree = categoryTree(categories);
  const activeCategory = tree.byId.get(Number(params.get('cat')));
  const legacyCategory = activeCategory ? '' : params.get('category') || '';
  const query = (params.get('q') || '').trim().slice(0, 100);
  const terms = catalogSearchKey(query).split(/\s+/).filter(Boolean);
  const min = amount(params.get('min'));
  const max = amount(params.get('max'));
  const inStock = params.get('stock') === '1';
  const selected = selection(params);
  const usedCategories = new Set();
  const legacy = new Set();
  const withinRange = (offer, product) => (!inStock || (!product.isDemo && offer.stock > 0)) &&
    (min === null || offer.price >= min) && (max === null || offer.price <= max);
  const base = [];
  for (const product of products) {
    const id = categoryId(product, tree);
    const path = tree.path(id);
    for (const category of path) usedCategories.add(category.id);
    if (!id && product.category) legacy.add(product.category);
    if (activeCategory && !tree.contains(id, activeCategory.id)) continue;
    if (legacyCategory && keyFor(product.category) !== keyFor(legacyCategory)) continue;
    const always = productFacets(product);
    const entries = offers(product).map(offer => {
      const facets = new Map();
      for (const [key, group] of always) facets.set(key, { name: group.name, values: new Map(group.values) });
      for (const { label, value } of offer.options) addFacet(facets, label, [value]);
      return { offer, facets };
    });
    if (!entries.length) entries.push({ offer: { price: product.price, stock: 0 }, facets: always });
    if (terms.length) {
      const index = searchable(product, path, entries);
      if (!terms.every(term => index.includes(term))) continue;
    }
    const available = entries.filter(entry => withinRange(entry.offer, product));
    if (available.length) base.push({ product, entries: available });
  }

  const results = [];
  const groups = new Map();
  for (const row of base) {
    const matching = row.entries.filter(entry => matches(entry, selected));
    if (matching.length) results.push({ product: row.product, offers: matching.map(({ offer }) => offer) });
    const counted = new Set();
    for (const entry of row.entries) {
      for (const [key, group] of entry.facets) {
        if (!matches(entry, selected, key)) continue;
        if (!groups.has(key)) groups.set(key, { key, name: group.name, values: new Map() });
        const values = groups.get(key).values;
        for (const [value, label] of group.values) {
          const pair = key + '\0' + value;
          if (counted.has(pair)) continue;
          counted.add(pair);
          if (!values.has(value)) values.set(value, { value, label, count: 0 });
          values.get(value).count++;
        }
      }
    }
  }

  for (const [key, values] of selected) {
    if (!groups.has(key)) groups.set(key, { key, name: key.slice(2), values: new Map() });
    const group = groups.get(key);
    for (const value of values) {
      if (!group.values.has(value)) group.values.set(value, { value, label: value, count: 0 });
    }
  }

  const sorting = params.get('sort');
  if (sorting === 'asc' || sorting === 'desc') {
    results.sort((a, b) => (sorting === 'asc' ? 1 : -1) *
      (shownPrice(a.product, a.offers).value - shownPrice(b.product, b.offers).value));
  }
  const favoriteFacets = ['Marchio', 'Pubblico', 'Taglia', 'Colore'].map(groupKey);
  const order = value => favoriteFacets.includes(value) ? favoriteFacets.indexOf(value) : favoriteFacets.length;
  const facets = [...groups.values()]
    .sort((a, b) => order(a.key) - order(b.key) || compareLabels(a.name, b.name))
    .map(group => ({ ...group, values: [...group.values.values()].sort((a, b) => compareLabels(a.label, b.label)) }));

  return {
    tree, results, facets, selected, query, activeCategory, legacyCategory,
    categories: tree.ordered.filter(item => usedCategories.has(item.id)),
    legacy: [...legacy].sort(compareLabels),
  };
}


// A missing seller field means the catalog API has not confirmed the
// listing owner. Only an explicit null identifies a legacy Davveroo listing.
export function listingSeller(product) {
  if (!product || product.isDemo || !Object.hasOwn(product, 'seller')) return null;
  if (product.seller === null) return { name: 'Davveroo', email: 'info@davveroo.it' };
  const { name, email } = product.seller ?? {};
  if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' ||
      !/^[^\s@,;<>?&#]+@[^\s@,;<>?&#]+\.[^\s@,;<>?&#]+$/.test(email)) return null;
  return { name: name.trim(), email };
}
