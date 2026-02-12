import React from 'react';
import { DiffBlock } from '../types';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

interface DiffSidebarProps {
  blocks: DiffBlock[];
  changesCount: number;
}

export const DiffSidebar: React.FC<DiffSidebarProps> = ({ blocks, changesCount }) => {
  const changes = blocks.filter(b => b.type !== 'unchanged');

  const scrollToBlock = (id: string) => {
    const el = document.getElementById(`diff-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // highlight effect
      el.classList.add('ring-2', 'ring-primary', 'ring-inset');
      setTimeout(() => el.classList.remove('ring-2', 'ring-primary', 'ring-inset'), 2000);
    }
  };

  if (changesCount === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 text-slate-400 bg-white border-l border-slate-200">
        <CheckCircle2 size={48} className="text-green-500 mb-4" />
        <p className="text-center font-medium text-slate-700">No Differences Found</p>
        <p className="text-center text-sm mt-2">The text content in both files is identical.</p>
      </div>
    );
  }

  const getStyles = (type: string) => {
    switch (type) {
      case 'added':
        return {
          card: 'bg-green-50 text-green-800 hover:border-green-200',
          badge: 'bg-green-200',
          symbol: '+'
        };
      case 'removed':
        return {
          card: 'bg-red-50 text-red-800 hover:border-red-200',
          badge: 'bg-red-200',
          symbol: '-'
        };
      case 'modified':
        return {
          card: 'bg-blue-50 text-blue-800 hover:border-blue-200',
          badge: 'bg-blue-200',
          symbol: '~'
        };
      default:
        return {
          card: 'bg-slate-50',
          badge: 'bg-slate-200',
          symbol: '?'
        };
    }
  };

  return (
    <div className="h-full flex flex-col bg-white border-l border-slate-200 w-80 shadow-xl z-10">
      <div className="p-5 border-b border-slate-100 bg-slate-50/50 backdrop-blur-sm">
        <h3 className="font-semibold text-slate-800 flex items-center gap-2">
          <AlertCircle size={18} className="text-amber-500" />
          {changesCount} Differences
        </h3>
        <p className="text-xs text-slate-500 mt-1">Click to jump to the change</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {changes.map((block, idx) => {
          const styles = getStyles(block.type);
          return (
            <button
              key={block.id}
              onClick={() => scrollToBlock(block.id)}
              className={`w-full text-left p-3 rounded-lg text-sm transition-all border border-transparent hover:shadow-md ${styles.card}`}
            >
              <div className="flex items-start gap-2">
                <span className={`mt-0.5 text-xs font-mono px-1.5 rounded ${styles.badge}`}>
                  {styles.symbol}
                </span>
                <span className="line-clamp-2 font-medium leading-snug opacity-90">
                  {block.content.substring(0, 100) || "(Empty line)"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
