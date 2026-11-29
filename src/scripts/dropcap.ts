/**
 * The first long paragraph of an article gets a large orange initial. Short opening lines (a byline, a link to the full paper,
 * an italic subtitle) are skipped, so the initial lands on the first real paragraph. Without scripts there is simply no initial.
 */
const prose = document.querySelector<HTMLElement>('.article .prose');
if (prose) {
  for (const child of [...prose.children].slice(0, 8)) {
    if (child.tagName !== 'P' || child.classList.contains('lede')) continue;
    const text = (child.textContent ?? '').trim();
    // A paragraph that is only one italic, bold or linked phrase is a line of its own, not the start of the text.
    const whole = child.children.length === 1 && (child.firstElementChild?.textContent ?? '').trim() === text;
    if (text.length >= 140 && !whole && /^[\p{L}\p{N}]/u.test(text)) {
      child.classList.add('dropcap');
      break;
    }
  }
}
