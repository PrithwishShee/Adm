import * as XLSX from 'xlsx';

export type Student = {
  roll: string;
  name: string;
  class: string;
  photo: string;  // base64 string or image URL
};

export function parseExcel(file: File): Promise<Student[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        let json: any[] = XLSX.utils.sheet_to_json(sheet);

        // Map raw json to Student[]
        const students: Student[] = json.map(item => ({
          roll: (item['roll'] || item['Roll'] || item['Roll Number'] || '').toString(),
          name: (item['name'] || item['Name'] || '').toString(),
          class: (item['class'] || item['Class'] || '').toString(),
          photo: (item['photo'] || item['Photo'] || '').toString(),
        })).filter(s => s.roll && s.name && s.class && s.photo);

        resolve(students);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = () => reject("Failed to read file");
    reader.readAsArrayBuffer(file);
  });
}
