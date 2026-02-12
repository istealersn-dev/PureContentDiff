export interface DiffBlock {
  id: string;
  type: 'added' | 'removed' | 'unchanged' | 'modified';
  content: string; // The text content
  originalContent?: string; // For modified blocks, what it was before
  lineNumber?: number;
}

export interface DiffResult {
  blocks: DiffBlock[];
  changesCount: number;
}

export interface FileData {
  name: string;
  content: string; // HTML string
  processedText: string; // Extracted text
}
