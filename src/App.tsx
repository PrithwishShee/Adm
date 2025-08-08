import React, { useState } from 'react';
import FileUploader from './components/FileUploader';
import StudentTable from './components/StudentTable';
import AdmitCards from './components/AdmitCards';
import { parseExcel, type Student } from './utils/parseExcel';

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [fileUploaded, setFileUploaded] = useState(false);

  const handleFile = async (file: File) => {
    try {
      const data = await parseExcel(file);
      setStudents(data);
      setFileUploaded(true);
    } catch (err) {
      alert("Failed to parse Excel file: " + err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-tr from-blue-100 via-indigo-200 to-white relative">
  <span className="absolute top-4 right-6 bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full shadow-md animate-fade-in">Secure</span>
  <header className="py-8 text-center">
    <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 mb-2 tracking-tight animate-fade-in">Admit Card Generator</h1>
    <p className="text-indigo-600 md:text-lg px-2 font-medium animate-fade-in">
      Upload an Excel file with student details and generate professional admit cards with advanced security and modern design
    </p>
  </header>
  <main className="flex-1 flex flex-col items-center justify-center px-2 w-full">
    {!fileUploaded && (
      <div className="w-full max-w-xl mx-auto flex flex-col items-center">
        <div className="w-full border-2 border-dashed border-indigo-400 rounded-xl bg-white shadow-xl flex flex-col items-center justify-center py-12 px-4 text-center mb-8 animate-fade-in transition-all duration-500">
          <FileUploader onFile={handleFile} />
          <p className="mt-3 text-gray-500 text-sm md:text-base">Supports <b>.xlsx</b> and <b>.xls</b> files up to 10MB</p>
        </div>
      </div>
    )}
    {fileUploaded && (
      <>
        <StudentTable students={students} />
        <AdmitCards students={students} />
      </>
    )}
  </main>
  <footer className="w-full bg-gradient-to-br from-gray-900 via-indigo-900 to-gray-800 text-white py-8 px-2 mt-10 shadow-2xl animate-fade-in transition-all duration-700">
    <div className="max-w-lg lg:max-w-3xl mx-auto">
      <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
        <span className="inline-block w-4 h-4 bg-green-400 rounded-full mr-2 shadow-md"></span>
        Security Features
      </h3>
      <ul className="grid gap-2 pl-5 list-disc text-sm md:text-lg">
        <li>Client-side processing</li>
        <li>Input sanitization</li>
        <li>File validation</li>
        <li>No data transmission</li>
        <li>Memory-only storage</li>
        <li>Production ready</li>
      </ul>
    </div>
  </footer>
  <style>{`
    @keyframes fade-in { from { opacity: 0; transform: translateY(16px);} to { opacity: 1; transform: translateY(0);} }
    .animate-fade-in { animation: fade-in 0.7s cubic-bezier(.4,0,.2,1) both; }
  `}
  </style>
  </div>
  );

}
