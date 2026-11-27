import * as XLSX from "xlsx";
import type { Student, ParsedRoster } from "../types/student";

export function parseExcelFile(file: File): Promise<ParsedRoster> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = event.target?.result;

        const workbook = XLSX.read(data, {
          type: "array",
        });

        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];

        if (!firstSheet) {
          reject(new Error("The spreadsheet contains no worksheets."));
          return;
        }

        const rows: unknown[][] = XLSX.utils.sheet_to_json(firstSheet, {
          header: 1,
          defval: "",
        });

        if (rows.length < 2) {
          reject(
            new Error(
              "The spreadsheet must contain a header row and at least one student.",
            ),
          );
          return;
        }

        const headers = (rows[0] as unknown[]).map((header) =>
          String(header).trim(),
        );

        const rawRows = rows.slice(1);

        const students: Student[] = rawRows
          .filter((row) => {
            const values = row as unknown[];

            return values.some(
              (value) => String(value ?? "").trim() !== "",
            );
          })
          .map((row, index) => {
            const values = row as unknown[];

            return {
              id: String(index + 1),
              rollNumber: String(values[0] ?? "").trim(),
              name: String(values[1] ?? "").trim(),
            };
          })
          .filter((student) => student.rollNumber && student.name);

        if (students.length === 0) {
          reject(
            new Error(
              "No valid students found. Please ensure the first column contains roll numbers and the second contains names.",
            ),
          );
          return;
        }

        resolve({
          students,
          headers,
          rawRows: rawRows as unknown[][],
        });
      } catch {
        reject(
          new Error(
            "Unable to read this spreadsheet. Please check the file format.",
          ),
        );
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read the selected file."));
    };

    reader.readAsArrayBuffer(file);
  });
}