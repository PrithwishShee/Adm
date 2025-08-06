import React from 'react';
import type { Student } from '../utils/parseExcel';

interface StudentTableProps {
  students: Student[];
}

export default function StudentTable({ students }: StudentTableProps) {
  if (students.length === 0) return null;

  const headers = Object.keys(students[0]);

  return (
    <div className="overflow-x-auto px-4 py-4 max-w-full">
      <table className="min-w-full table-auto border-collapse border border-gray-300 shadow rounded">
        <thead className="bg-blue-200">
          <tr>
            {headers.map(header => (
              <th key={header} className="border border-gray-300 px-3 py-2 text-left">
                {header.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((student, idx) => (
            <tr key={idx} className="odd:bg-white even:bg-gray-100 hover:bg-blue-50">
              {headers.map((key) => (
                <td key={key} className="border px-3 py-2 text-center">
                  {key === 'photo' ? (
                    <img
                      src={student.photo}
                      alt="student"
                      className="mx-auto rounded h-12 w-12 object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = ''; }} // fallback blank
                    />
                  ) : (
                    student[key as keyof Student] || ''
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
