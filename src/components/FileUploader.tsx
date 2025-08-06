import React, { useRef } from 'react';

interface FileUploaderProps {
  onFile: (file: File) => void;
}

export default function FileUploader({ onFile }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && /\.xlsx?$/.test(file.name)) {
      onFile(file);
    } else {
      alert('Please upload a valid Excel (.xlsx) file.');
    }
  };

  return (
    <div className="flex flex-col items-center py-8">
      <input
        type="file"
        accept=".xlsx"
        ref={inputRef}
        onChange={handleChange}
        className="hidden"
      />
      <button
        onClick={() => inputRef.current?.click()}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow transition"
      >
        Upload Excel File
      </button>
    </div>
  );
}
