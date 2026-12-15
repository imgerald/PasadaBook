// Builds elements without innerHTML, so user text can never run as code.
export const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.flat().filter((c) => c !== null && c !== false && c !== undefined));
  return node;
};

export const field = (label, control) => el('label', {}, label, control);

export const select = (name, options, value) => {
  const node = el('select', { name }, options.map(([v, text]) => el('option', { value: v }, text)));
  if (value) node.value = value;
  return node;
};

export const row = (label, value) =>
  el('div', { className: 'row' }, el('span', {}, label), el('strong', {}, value));

export const onSubmit = (handler) => (event) => {
  event.preventDefault();
  handler(Object.fromEntries(new FormData(event.target)));
};
