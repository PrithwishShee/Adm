import React, { useRef } from 'react';

interface FileUploaderProps {
  onFile: (file: File) => void;
}

export default function FileUploader({ onFile }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = React.useState(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => setDragActive(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && /\.xlsx?$/i.test(file.name)) {
      onFile(file);
    } else {
      alert('Please upload a valid Excel (.xlsx) file.');
    }
  };

  return (
    <div
  onDrop={handleDrop}
  onDragOver={handleDragOver}
  onDragLeave={handleDragLeave}
  className={`flex flex-col items-center justify-center w-full gap-y-4 transition border-2 rounded-xl p-6 ${
    dragActive ? 'border-indigo-500 bg-indigo-50 shadow-xl' : ''
  }`}
  style={{ minHeight: '100px' }}
>
  <div className="flex flex-col items-center">
    <div className="bg-indigo-100 p-3 rounded-full mb-2 animate-fade-in shadow-md">
      {/* Nice SVG upload icon here */}
    </div>
    <div className="text-base text-gray-700 mb-1">
      <span className="font-medium">Drag &amp; drop your Excel file</span>
      <span className="block text-indigo-500 text-xs">or</span>
    </div>
    <button
      onClick={() => inputRef.current?.click()}
      className="bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 text-white px-5 py-2 rounded-md shadow-lg transition-transform duration-250 hover:scale-105 active:scale-95"
    >
      Browse Files
    </button>
    <input
      ref={inputRef}
      type="file"
      accept=".xlsx,.xls"
      className="hidden"
      onChange={handleChange}
    />
  </div>
</div>

  );
}
