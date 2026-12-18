// Shared screen helpers for the controllers.
const view = document.querySelector('#view');
const message = document.querySelector('#message');
const toast = document.querySelector('#toast');
let timer;
let toastTimer;

export const render = (nodes) =>
  view.replaceChildren(...[nodes].flat(Infinity).filter(Boolean));

export const notify = (text, type = 'error') => {
  clearTimeout(timer);
  message.textContent = text;
  message.className = type;
  message.hidden = !text;
  if (text) timer = setTimeout(() => { message.hidden = true; }, 4000);
};

export const showToast = (text, onUndo) => {
  clearTimeout(toastTimer);
  const label = document.createElement('span');
  label.textContent = text;
  const undo = document.createElement('button');
  undo.type = 'button';
  undo.className = 'toast-undo';
  undo.textContent = 'Undo';
  undo.addEventListener('click', () => {
    clearTimeout(toastTimer);
    toast.hidden = true;
    toast.replaceChildren();
    onUndo();
  });
  toast.replaceChildren(label, undo);
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
    toast.replaceChildren();
  }, 5000);
};
