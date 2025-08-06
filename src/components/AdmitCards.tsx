import React from 'react';
import type { Student } from '../utils/parseExcel';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface AdmitCardsProps {
  students: Student[];
}

// Individual card React component (used internally)
const AdmitCardItem = ({ student }: { student: Student }) => {
  return (
    <div className="border border-gray-400 rounded p-4 shadow-md mb-6 mx-auto w-[250px] text-center" style={{fontFamily: 'Arial, sans-serif'}}>
      <img
        src={student.photo}
        alt={student.name}
        className="mx-auto rounded mb-2 object-cover"
        style={{ width: '80px', height: '80px' }}
        onError={(e) => { (e.target as HTMLImageElement).src = ''; }} // fallback blank
      />
      <h2 className="font-bold text-lg">{student.name}</h2>
      <p><b>Roll No:</b> {student.roll}</p>
      <p><b>Class:</b> {student.class}</p>
    </div>
  );
};

export default function AdmitCards({ students }: AdmitCardsProps) {
  const cardsPerPage = 3;

  // Generate PDF with 3 admit cards per A4 page
  const generatePdf = async () => {
    const pdf = new jsPDF({
      unit: 'pt',
      format: 'a4',
      orientation: 'portrait',
    });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Container div styles
    const container = document.createElement('div');
    container.style.width = `${pageWidth}px`;
    container.style.minHeight = `${pageHeight}px`;
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.justifyContent = 'space-around';
    container.style.background = 'white';
    container.style.padding = '24px';
    container.style.boxSizing = 'border-box';

    document.body.appendChild(container);

    for (let i = 0; i < students.length; i += cardsPerPage) {
      container.innerHTML = '';

      const group = students.slice(i, i + cardsPerPage);

      // Add 3 cards
      group.forEach(student => {
        const cardDiv = document.createElement('div');
        cardDiv.style.border = '1px solid #888';
        cardDiv.style.borderRadius = '8px';
        cardDiv.style.padding = '12px';
        cardDiv.style.width = '100%';
        cardDiv.style.marginBottom = '16px';
        cardDiv.style.textAlign = 'center';
        cardDiv.style.fontFamily = 'Arial, sans-serif';
        cardDiv.style.boxSizing = 'border-box';

        cardDiv.innerHTML = `
          <img
            src="${student.photo}"
            alt="student photo"
            style="width:80px; height:80px; border-radius: 8px; object-fit: cover; margin-bottom: 12px;"
            onerror="this.style.display='none'"
          />
          <h2 style="margin:0 0 8px; font-weight:bold; font-size: 18px;">${student.name}</h2>
          <p style="margin:0 0 4px;">Roll No: <b>${student.roll}</b></p>
          <p style="margin:0;">Class: <b>${student.class}</b></p>
        `;
        container.appendChild(cardDiv);
      });

      // Render div to canvas and then to PDF
      const canvas = await html2canvas(container, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight);

      if (i + cardsPerPage < students.length) {
        pdf.addPage();
      }
    }

    document.body.removeChild(container);
    pdf.save('admit-cards.pdf');
  };

  if (students.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4">
      <h2 className="text-xl font-semibold mb-4 text-center">Admit Cards Preview</h2>
      <div className="flex flex-wrap justify-center gap-6">
        {students.map((s, i) => (
          <AdmitCardItem key={i} student={s} />
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <button
          onClick={generatePdf}
          className="bg-green-600 text-white px-8 py-2 rounded shadow hover:bg-green-700 transition"
        >
          Download PDF (3 per A4 page)
        </button>
      </div>
    </div>
  );
}
