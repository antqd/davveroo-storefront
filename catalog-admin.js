import { categoryTree } from './catalog-tree.js';

function node(tag, settings = {}) {
  return Object.assign(document.createElement(tag), settings);
}

function button(label, action) {
  const control = node('button', { type: 'button', className: 'secondary', textContent: label });
  control.addEventListener('click', action);
  return control;
}

function field(title, control) {
  const label = node('label', { textContent: title });
  label.append(control);
  return label;
}

export function fillCategories(select, categories, selected, emptyLabel, exclude = null) {
  const tree = categoryTree(categories);
  select.replaceChildren(new Option(emptyLabel, ''));
  for (const category of tree.ordered) {
    if (exclude && tree.contains(category.id, exclude)) continue;
    select.add(new Option(tree.label(category.id), category.id));
  }
  select.value = String(selected ?? '');
}

export function productEditor(form) {
  const attributeRows = form.querySelector('#attribute-rows');
  const variantRows = form.querySelector('#variant-rows');
  const variantFields = form.querySelector('#variant-fields');
  const { usesVariants, categoryId, category, stock } = form.elements;
  const legacyCategory = form.querySelector('#legacy-category');
  let skuIndex = 0;

  function syncCategory() {
    const legacy = !categoryId.value && Boolean(category.value);
    categoryId.required = !legacy;
    legacyCategory.hidden = !legacy;
  }

  function syncVariants() {
    variantFields.disabled = !usesVariants.checked;
    variantFields.hidden = !usesVariants.checked;
    stock.disabled = usesVariants.checked;
    if (usesVariants.checked && !variantRows.children.length) addVariant();
  }

  function addProperty(container, data = {}, multiple = false, focus = false) {
    const row = node('div', { className: 'catalog-property-row' });
    const label = node('input', { value: data.label ?? '', maxLength: 60, required: true, placeholder: multiple ? 'Materiale' : 'Taglia' });
    const value = node('input', {
      value: multiple ? (data.values ?? []).join(', ') : data.value ?? '',
      maxLength: multiple ? 1800 : 100, required: true, placeholder: multiple ? 'Cotone, lino' : 'M',
    });
    row.append(field(multiple ? 'Caratteristica' : 'Opzione', label),
      field(multiple ? 'Valori' : 'Valore', value), button('Rimuovi', () => row.remove()));
    container.append(row);
    if (focus) label.focus();
  }

  function addVariant(variant = {}, focus = false) {
    const card = node('section', { className: 'variant-card' });
    card.dataset.id = variant.id ?? '';
    const index = ++skuIndex;
    const top = node('div', { className: 'variant-top' });
    const sku = node('input', { value: variant.sku ?? '', maxLength: 64, required: true });
    const price = node('input', { type: 'number', step: '0.01', min: '0.50', max: '99999.99', value: variant.price == null ? '' : (variant.price / 100).toFixed(2) });
    const quantity = node('input', { type: 'number', step: '1', min: '0', max: '999999', value: variant.stock ?? 0, required: true });
    const visible = node('input', { type: 'checkbox', checked: variant.active !== false });
    top.append(field('SKU variante ' + index, sku), field('Prezzo variante (€)', price), field('Scorta variante', quantity));
    const optionRows = node('div', { className: 'variant-options' });
    for (const option of variant.options ?? [{ label: 'Taglia', value: '' }]) addProperty(optionRows, option);
    const actions = node('div', { className: 'variant-actions' });
    const state = field('In vendita', visible);
    state.className = 'check';
    actions.append(button('Aggiungi opzione', () => addProperty(optionRows, {}, false, true)), state);
    if (!variant.id) actions.append(button('Rimuovi variante', () => card.remove()));
    card.append(top, optionRows, actions);
    variantRows.append(card);
    if (focus) sku.focus();
  }

  form.querySelector('#add-attribute').onclick = () => addProperty(attributeRows, {}, true, true);
  form.querySelector('#add-variant').onclick = () => addVariant({}, true);
  usesVariants.onchange = syncVariants;
  categoryId.onchange = syncCategory;

  function values(container, multiple = false) {
    return [...container.children].map(row => {
      const [label, value] = row.querySelectorAll('input');
      return multiple
        ? { label: label.value, values: value.value.split(',').map(part => part.trim()).filter(Boolean) }
        : { label: label.value, value: value.value };
    });
  }

  return {
    load(product, categories) {
      category.value = product?.categoryId ? '' : product?.category ?? '';
      fillCategories(categoryId, categories, product?.categoryId, category.value ? 'Mantieni categoria esistente' : 'Seleziona una categoria');
      attributeRows.replaceChildren();
      variantRows.replaceChildren();
      skuIndex = 0;
      for (const row of product?.attributes ?? []) addProperty(attributeRows, row, true);
      for (const variant of product?.variants ?? []) addVariant(variant);
      form.elements.brand.value = product?.brand ?? '';
      form.elements.audiences.value = (product?.audiences ?? []).join(', ');
      usesVariants.checked = product?.usesVariants ?? false;
      syncCategory();
      syncVariants();
    },
    values() {
      const variants = [...variantRows.children].map(card => {
        const [sku, price, quantity] = card.querySelectorAll('.variant-top input');
        return {
          id: Number(card.dataset.id) || undefined, sku: sku.value,
          price: price.value ? Math.round(price.valueAsNumber * 100) : null,
          stock: quantity.valueAsNumber, options: values(card.querySelector('.variant-options')),
          active: card.querySelector('input[type="checkbox"]').checked,
        };
      });
      return {
        categoryId: Number(categoryId.value) || null, category: category.value,
        brand: form.elements.brand.value,
        audiences: form.elements.audiences.value.split(',').map(value => value.trim()).filter(Boolean),
        usesVariants: usesVariants.checked,
        attributes: values(attributeRows, true),
        ...(usesVariants.checked ? { variants } : { disableVariants: true }),
      };
    },
  };
}
