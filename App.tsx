import React, { useState, useEffect } from 'react';
import { FileUploader } from './components/FileUploader';
import { DiffBlockView } from './components/DiffBlockView';
import { DiffSidebar } from './components/DiffSidebar';
import { calculateDiff } from './utils/diffEngine';
import { FileData, DiffResult } from './types';
import { FileDiff, ArrowLeftRight, RotateCcw } from 'lucide-react';

const App: React.FC = () => {
  const [fileA, setFileA] = useState<FileData | null>(null);
  const [fileB, setFileB] = useState<FileData | null>(null);
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null);

  useEffect(() => {
    if (fileA && fileB) {
      const result = calculateDiff(fileA.processedText, fileB.processedText);
      setDiffResult(result);
    } else {
      setDiffResult(null);
    }
  }, [fileA, fileB]);

  const handleReset = () => {
    setFileA(null);
    setFileB(null);
    setDiffResult(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Header - Sticky */}
      <header className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm flex-shrink-0 z-40">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <FileDiff size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">PureContent Diff</h1>
            <p className="text-xs text-slate-500 font-medium">Compare HTML text content, ignoring tags</p>
          </div>
        </div>
        
        {(fileA || fileB) && (
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg transition-colors"
          >
            <RotateCcw size={16} />
            Start Over
          </button>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        
        {/* If files are not both loaded, show upload screen */}
        {(!fileA || !fileB) ? (
          <div className="w-full flex-1 p-8">
            <div className="max-w-5xl mx-auto flex flex-col justify-center min-h-[60vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[50vh] min-h-[400px]">
                <FileUploader 
                  label="Original Version (Version A)" 
                  onFileLoaded={setFileA} 
                />
                <FileUploader 
                  label="Modified Version (Version B)" 
                  onFileLoaded={setFileB} 
                />
              </div>
              <div className="mt-12 text-center text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
                <p>Upload two HTML files to compare their text content.</p>
                <p>The tool automatically strips all tags, attributes, and scripts to focus 100% on the readable text.</p>
              </div>
            </div>
          </div>
        ) : (
          /* Comparison View */
          <div className="flex w-full items-start">
            {/* Main Diff Area - Flows naturally with document scroll */}
            <div className="flex-1 bg-white min-h-[calc(100vh-80px)]" id="diff-container">
              <div className="max-w-4xl mx-auto py-8 px-8">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
                   <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className="font-semibold bg-slate-100 px-3 py-1 rounded-full text-slate-800">{fileA.name}</span>
                      <ArrowLeftRight size={16} className="text-slate-400" />
                      <span className="font-semibold bg-slate-100 px-3 py-1 rounded-full text-slate-800">{fileB.name}</span>
                   </div>
                </div>

                <div className="space-y-0 shadow-sm border border-slate-100 rounded-xl overflow-hidden bg-white">
                  {diffResult?.blocks.map((block, index) => (
                    <DiffBlockView key={block.id} block={block} blockIndex={index} />
                  ))}
                </div>
                
                <div className="mt-12 text-center text-slate-400 text-xs pb-12">
                  End of Comparison
                </div>
              </div>
            </div>

            {/* Sidebar Results - Sticky positioned */}
            {diffResult && (
              <div className="sticky top-[73px] h-[calc(100vh-73px)] flex-shrink-0 z-30">
                <DiffSidebar blocks={diffResult.blocks} changesCount={diffResult.changesCount} />
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;