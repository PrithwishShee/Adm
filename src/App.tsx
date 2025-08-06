import React, { useState, Suspense } from 'react';
import FileUploader from './components/FileUploader';
import StudentTable from './components/StudentTable';
import { parseExcel, type Student } from './utils/parseExcel';

// Lazy-load the big component
const AdmitCards = React.lazy(() => import('./components/AdmitCards'));

function App() {
  const [students, setStudents] = useState<Student[]>([]);

  const handleFile = async (file: File) => {
    try {
      const data = await parseExcel(file);
      setStudents(data);
    } catch (err) {
      alert("Failed to parse Excel file: " + err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="text-3xl font-bold text-center py-6 text-blue-700">
        Admit Card Generator
      </header>
      <FileUploader onFile={handleFile} />
      <StudentTable students={students} />
      <Suspense fallback={<div className="text-center py-8 text-blue-600">Loading admit cards…</div>}>
        <AdmitCards students={students} />
      </Suspense>
    </div>
  );
}

export default App;
