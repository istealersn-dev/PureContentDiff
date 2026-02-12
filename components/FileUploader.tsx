import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
import { extractContentFromHtml } from '../utils/htmlProcessor';
import { FileData } from '../types';

interface FileUploaderProps {
  label: string;
  onFileLoaded: (data: FileData | null) => void;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ label, onFileLoaded }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const processed = extractContentFromHtml(text);
      setFileName(file.name);
      onFileLoaded({
        name: file.name,
        content: text,
        processedText: processed,
      });
    };
    reader.readAsText(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFileName(null);
    onFileLoaded(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col gap-2 h-full">
      <span className="text-sm font-medium text-slate-600 uppercase tracking-wide">{label}</span>
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-xl transition-all cursor-pointer h-full min-h-[200px]
          ${isDragging ? 'border-primary bg-blue-50' : 'border-slate-300 hover:border-primary/50 hover:bg-slate-50'}
          ${fileName ? 'bg-white border-solid border-slate-200 shadow-sm' : ''}
        `}
      >
        <input
          type="file"
          accept=".html,.htm"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileInput}
        />

        {fileName ? (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="bg-blue-100 p-3 rounded-full mb-3 text-primary">
              <FileText size={32} />
            </div>
            <p className="text-slate-700 font-medium text-lg text-center break-all px-4">{fileName}</p>
            <button
              onClick={handleClear}
              className="mt-4 flex items-center gap-1 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 px-3 py-1 rounded-full transition-colors"
            >
              <X size={16} /> Remove
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center text-slate-400">
            <UploadCloud size={48} className="mb-4" />
            <p className="text-center font-medium text-slate-600">Click to upload or drag & drop</p>
            <p className="text-center text-sm text-slate-400 mt-1">HTML files only</p>
          </div>
        )}
      </div>
    </div>
  );
};
