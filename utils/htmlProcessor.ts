/**
 * Parses HTML string and extracts text content while preserving block structure.
 * It ignores attributes and tags, focusing purely on human-readable content.
 */
export const extractContentFromHtml = (html: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  
  // We want to walk the tree. 
  // If it's a block element, we ensure a newline is added.
  // If it's inline, we just append text.
  
  const blockTags = new Set([
    'ADDRESS', 'ARTICLE', 'ASIDE', 'BLOCKQUOTE', 'CANVAS', 'DD', 'DIV', 'DL', 'DT', 
    'FIELDSET', 'FIGCAPTION', 'FIGURE', 'FOOTER', 'FORM', 'H1', 'H2', 'H3', 'H4', 'H5', 
    'H6', 'HEADER', 'HR', 'LI', 'MAIN', 'NAV', 'NOSCRIPT', 'OL', 'P', 'PRE', 'SECTION', 
    'TABLE', 'TFOOT', 'UL', 'VIDEO', 'TR', 'TD', 'TH'
  ]);

  let accumulatedText = "";

  function walk(node: Node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent || "";
      // Normalize whitespace within the text node itself: 
      // Replace multiple spaces/tabs with single space, but keep the text.
      // We don't want to aggressively strip all newlines yet, we handle structure via tags.
      accumulatedText += text.replace(/\s+/g, ' ');
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tagName = (node as Element).tagName;
      
      // Ignore scripts and styles completely
      if (tagName === 'SCRIPT' || tagName === 'STYLE' || tagName === 'NOSCRIPT') {
        return;
      }

      // Before entering a block tag, ensure we are on a new line (logic can be refined)
      const isBlock = blockTags.has(tagName);
      
      if (isBlock && accumulatedText.trim().length > 0 && !accumulatedText.endsWith('\n')) {
        accumulatedText += "\n";
      }

      // Recursively walk children
      node.childNodes.forEach(walk);

      // After leaving a block tag, add a newline to separate from next block
      if (isBlock) {
        accumulatedText += "\n";
      }
    }
  }

  walk(doc.body);

  // Final cleanup: 
  // 1. Split by newlines
  // 2. Trim each line
  // 3. Filter empty lines
  // 4. Join back with newlines
  return accumulatedText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n');
};
