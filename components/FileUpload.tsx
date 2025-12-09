import React, { useCallback } from 'react';
import { CsvFile } from '../types';

interface FileUploadProps {
  onFileLoaded: (file: CsvFile) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileLoaded }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim() !== '');
      if (lines.length > 0) {
        const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
        const previewData = lines.slice(1, 6).map(line => line.split(','));
        // Keep first 50 lines for context to avoid huge payloads
        const contentSnippet = lines.slice(0, 50).join('\n');
        
        onFileLoaded({
          name: file.name,
          content: contentSnippet,
          headers,
          preview: previewData
        });
      }
    };
    reader.readAsText(file);
  }, [onFileLoaded]);

  return (
    <div className="w-full p-6 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors text-center cursor-pointer relative">
      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div className="flex flex-col items-center justify-center space-y-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="text-sm font-medium text-slate-700">
          CSV dosyanızı yüklemek için tıklayın veya sürükleyin
        </p>
        <p className="text-xs text-slate-500">Maksimum dosya boyutu: 5MB</p>
      </div>
    </div>
  );
};

export default FileUpload;
