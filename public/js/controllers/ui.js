// Shared screen helpers for the controllers.
const view = document.querySelector('#view');
const message = document.querySelector('#message');
let timer;

export const render = (nodes) =>
  view.replaceChildren(...[nodes].flat(Infinity).filter(Boolean));

export const notify = (text, type = 'error') => {
  clearTimeout(timer);
  message.textContent = text;
  message.className = type;
  message.hidden = !text;
  if (text) timer = setTimeout(() => { message.hidden = true; }, 4000);
};
