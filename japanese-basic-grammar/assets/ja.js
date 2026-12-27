// Marks every run of Japanese on the page as lang="ja", also in feedback that widgets write later. Without it the system
// font can draw some kanji in their Chinese shape, and screen readers read them wrong. Load it last. Nothing to configure.
(() => {
  const japanese = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]+/;
  const mark = root => {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), texts = [];
    while (walk.nextNode()) if (japanese.test(walk.currentNode.data) && !walk.currentNode.parentElement.closest('[lang="ja"], script, style')) texts.push(walk.currentNode);
    texts.forEach(text => text.replaceWith(...text.data.split(new RegExp(`(${japanese.source})`)).filter(Boolean).map(part => {
      if (!japanese.test(part)) return part;
      const span = document.createElement('span');
      span.lang = 'ja'; span.textContent = part;
      if (part.length < 7) span.style.whiteSpace = 'nowrap'; // a short word in English text stays in one piece
      return span;
    })));
  };
  mark(document.body);
  new MutationObserver(changes => changes.forEach(c => c.addedNodes.length && mark(c.target))).observe(document.body, { childList: true, subtree: true });
})();
