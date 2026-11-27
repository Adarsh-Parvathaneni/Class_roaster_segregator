export interface Student {
  id: string;
  rollNumber: string;
  name: string;
}

export interface ParsedRoster {
  students: Student[];
  headers: string[];
  rawRows: unknown[][];
}