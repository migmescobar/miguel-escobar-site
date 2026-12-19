// Rehype plugin: a paragraph never ends on a lone word. The last space in each
// <p> becomes a no-break space, so the final two words wrap together (CSS
// text-wrap: pretty does the same where supported; this covers every browser).
// The same rule src/lib/text.ts (noOrphan) applies to summaries and standfirsts.
function lastSpace(node) {
  const kids = node.children || [];
  for (let i = kids.length - 1; i >= 0; i--) {
    const child = kids[i];
    if (child.type === 'text') {
      const at = child.value.lastIndexOf(' ');
      if (at !== -1) {
        child.value = child.value.slice(0, at) + '\u00a0' + child.value.slice(at + 1);
        return true;
      }
    } else if (child.type === 'element' && lastSpace(child)) {
      return true;
    }
  }
  return false;
}

function walk(node) {
  for (const child of node.children || []) {
    if (child.type !== 'element') continue;
    if (child.tagName === 'figure') continue;
    if (child.tagName === 'p') lastSpace(child);
    else walk(child);
  }
}

export default function rehypeNoOrphans() {
  return (tree) => walk(tree);
}
