// Marks every run of Spanish on these Japanese pages as lang="es", also in feedback that widgets write later, so that it gets
// its colour and screen readers pronounce it. Write other Latin text, such as English, inside lang="en". Load it last.
(() => {
  const spanish = /[¡¿«]*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ](?:[ A-Za-zÁÉÍÓÚÜÑáéíóúüñ¡¿?!.,«»-]*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ?!.»])?/;
  const mark = root => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) if (spanish.test(walk.currentNode.data) && !walk.currentNode.parentElement.closest('[lang="es"], [lang="en"], script, style')) texts.push(walk.currentNode);
    texts.forEach(text => text.replaceWith(...text.data.split(new RegExp(`(${spanish.source})`)).filter(Boolean).map(part => {
      if (!spanish.test(part)) return part;
      const span = document.createElement('span');
      span.lang = 'es'; span.textContent = part;
      return span;
    })));
  };
  mark(document.body);
  new MutationObserver(changes => changes.forEach(c => c.addedNodes.length && mark(c.target))).observe(document.body, { childList: true, subtree: true });
})();
