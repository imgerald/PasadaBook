// Builds elements without innerHTML, so user text can never run as code.
const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
const SVG_ELEMENTS = new Set(['svg', 'path', 'rect', 'circle', 'line', 'polyline', 'polygon', 'g', 'ellipse']);

export const el = (tag, props = {}, ...children) => {
  const isSvg = SVG_ELEMENTS.has(tag);
  const node = isSvg
    ? document.createElementNS(SVG_NAMESPACE, tag)
    : document.createElement(tag);
  if (isSvg) {
    Object.entries(props).forEach(([name, value]) => {
      if (name.startsWith('on') && typeof value === 'function')
        node.addEventListener(name.slice(2).toLowerCase(), value);
      else node.setAttribute(name === 'className' ? 'class' : name, String(value));
    });
  } else Object.assign(node, props);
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
