/** GLUE LIBS TOGETHER **/

lucide.createIcons();

document.body.addEventListener('htmx:afterSettle', function (event) {
    Alpine.initTree(event.target);
    lucide.createIcons();
});

const observer = new MutationObserver((mutations) => {
  for (const m of mutations) {
    for (const node of m.addedNodes) {
      if (node.nodeType === 1 && node.querySelector?.('[hx-get], [hx-post], [hx-put], [hx-delete]')) {
        htmx.process(node);
        lucide.createIcons();
      }
    }
  }
});

observer.observe(document.body, { childList: true, subtree: true });