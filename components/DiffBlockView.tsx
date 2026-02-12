import React, { useMemo } from 'react';
import { DiffBlock } from '../types';
import { calculateWordDiff } from '../utils/diffEngine';

interface DiffBlockViewProps {
  block: DiffBlock;
  blockIndex: number;
}

export const DiffBlockView: React.FC<DiffBlockViewProps> = ({ block, blockIndex }) => {
  
  // Memoize the word diff calculation for modified blocks
  const wordDiff = useMemo(() => {
    if (block.type === 'modified' && block.originalContent) {
      return calculateWordDiff(block.originalContent, block.content);
    }
    return null;
  }, [block]);

  // If the block is unchanged, just render it simply
  if (block.type === 'unchanged') {
    return (
      <div className="group flex border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
        <div className="w-12 py-3 px-2 text-xs text-slate-300 font-mono text-right select-none bg-slate-50/50">
          {blockIndex + 1}
        </div>
        <div className="flex-1 py-3 px-4 text-slate-600 leading-relaxed whitespace-pre-wrap font-sans">
          {block.content}
        </div>
      </div>
    );
  }

  // If added (pure addition, no replacement), green background
  if (block.type === 'added') {
    return (
      <div id={`diff-${block.id}`} className="group flex border-b border-green-100 bg-green-50/50 last:border-0 relative">
         <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-400"></div>
        <div className="w-12 py-3 px-2 text-xs text-green-700/50 font-mono text-right select-none">
          +
        </div>
        <div className="flex-1 py-3 px-4 text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
          <span className="bg-green-200 decoration-green-600/30 decoration-wavy underline-offset-4 rounded px-1 box-decoration-clone">
            {block.content}
          </span>
        </div>
      </div>
    );
  }

  // If removed (pure deletion), red background
  if (block.type === 'removed') {
    return (
      <div id={`diff-${block.id}`} className="group flex border-b border-red-100 bg-red-50/50 last:border-0 relative">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-400"></div>
        <div className="w-12 py-3 px-2 text-xs text-red-700/50 font-mono text-right select-none">
          -
        </div>
        <div className="flex-1 py-3 px-4 text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
          <span className="bg-red-200 decoration-red-600/30 decoration-wavy line-through decoration-2 rounded px-1 box-decoration-clone opacity-80">
            {block.content}
          </span>
        </div>
      </div>
    );
  }

  // If modified (content changed), highlight word differences
  if (block.type === 'modified' && wordDiff) {
    return (
      <div id={`diff-${block.id}`} className="group flex border-b border-blue-100 bg-blue-50/30 last:border-0 relative">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-400"></div>
        <div className="w-12 py-3 px-2 text-xs text-blue-700/50 font-mono text-right select-none">
          ~
        </div>
        <div className="flex-1 py-3 px-4 text-slate-800 leading-relaxed whitespace-pre-wrap font-sans">
          {wordDiff.map((part, index) => {
            if (part.added) {
              return (
                <span 
                  key={index} 
                  className="bg-green-100 text-green-800 decoration-green-500 underline decoration-2 underline-offset-2 rounded-sm px-0.5 box-decoration-clone"
                  title="Added"
                >
                  {part.value}
                </span>
              );
            }
            if (part.removed) {
              return (
                <span 
                  key={index} 
                  className="bg-red-100 text-red-700 decoration-red-500/70 line-through decoration-2 rounded-sm px-0.5 box-decoration-clone"
                  title="Removed"
                >
                  {part.value}
                </span>
              );
            }
            return <span key={index}>{part.value}</span>;
          })}
        </div>
      </div>
    );
  }
  
  return null;
};