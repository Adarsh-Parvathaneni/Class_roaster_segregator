import type { Student } from "../types/student";

export function shuffleStudents(students: Student[]): Student[] {
  const shuffled = [...students];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function generateGroups(
  students: Student[],
  groupCount: number,
): Student[][] {
  if (students.length === 0 || groupCount <= 0) {
    return [];
  }

  const shuffled = shuffleStudents(students);

  const groups: Student[][] = Array.from(
    { length: groupCount },
    () => [],
  );

  shuffled.forEach((student, index) => {
    groups[index % groupCount].push(student);
  });

  return groups;
}