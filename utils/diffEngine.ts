import * as Diff from 'https://esm.sh/diff@5.1.0';
import { DiffBlock, DiffResult } from '../types';

export const calculateDiff = (text1: string, text2: string): DiffResult => {
  // We use diffLines to compare line by line (paragraph by paragraph essentially due to our processor)
  const diffs = Diff.diffLines(text1, text2);
  
  const blocks: DiffBlock[] = [];
  let changesCount = 0;
  let lineCounter = 1;

  for (let i = 0; i < diffs.length; i++) {
    const part = diffs[i];
    const nextPart = diffs[i + 1];

    // Check for modification: Removed block followed immediately by an Added block
    if (part.removed && nextPart && nextPart.added) {
      changesCount++;
      blocks.push({
        id: crypto.randomUUID(),
        type: 'modified',
        content: nextPart.value,        // New content
        originalContent: part.value,    // Old content
        lineNumber: lineCounter
      });
      // Skip the next part since we merged it
      i++;
      // Increment line counter by the size of the added content
      lineCounter += nextPart.count || 0;
      continue;
    }

    if (part.added) {
      changesCount++;
      blocks.push({
        id: crypto.randomUUID(),
        type: 'added',
        content: part.value,
        lineNumber: lineCounter
      });
      lineCounter += part.count || 0;
    } else if (part.removed) {
      changesCount++;
      blocks.push({
        id: crypto.randomUUID(),
        type: 'removed',
        content: part.value,
        lineNumber: lineCounter
      });
      // Removed lines don't increment line counter for the new file
    } else {
      // Unchanged
      blocks.push({
        id: crypto.randomUUID(),
        type: 'unchanged',
        content: part.value,
        lineNumber: lineCounter
      });
      lineCounter += part.count || 0;
    }
  }

  return { blocks, changesCount };
};

export const calculateWordDiff = (text1: string, text2: string) => {
    return Diff.diffWords(text1, text2);
}
