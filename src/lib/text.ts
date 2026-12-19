/** Keeps the last two words of a line of copy together (a no-break space in
 *  place of the last space), so it never ends on a lone word. Markdown bodies
 *  get the same rule from integrations/rehype-no-orphans.mjs. */
export const noOrphan = (s: string) => {
  const at = s.lastIndexOf(' ');
  return at === -1 ? s : `${s.slice(0, at)}\u00a0${s.slice(at + 1)}`;
};
