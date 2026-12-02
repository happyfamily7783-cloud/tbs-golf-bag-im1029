// Tiny DOM helpers. Text goes through textContent; only scene titles (our own data) use innerHTML for <em>.
export function el(tagName, cls = '', text = null) {
  const n = document.createElement(tagName);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

export function tag(source) {
  return el('span', source === 'MODEL G-01' ? 'tag g01' : 'tag', source);
}
