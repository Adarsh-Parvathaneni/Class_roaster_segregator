import { Copy, Shuffle, Users } from "lucide-react";
import type { Student } from "../types/student";

interface Props {
  groups: Student[][];
  onRegenerate: () => void;
}

export default function GroupResults({
  groups,
  onRegenerate,
}: Props) {
  async function copyGroup(group: Student[], groupNumber: number) {
    const text = [
      `GROUP ${groupNumber}`,
      "",
      ...group.map(
        (student) => `${student.rollNumber} - ${student.name}`,
      ),
    ].join("\n");

    await navigator.clipboard.writeText(text);
  }

  async function copyAll() {
    const text = groups
      .map((group, index) => {
        return [
          `GROUP ${index + 1}`,
          "",
          ...group.map(
            (student) => `${student.rollNumber} - ${student.name}`,
          ),
        ].join("\n");
      })
      .join("\n\n-------------------\n\n");

    await navigator.clipboard.writeText(text);
  }

  return (
    <div className="mt-10">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Generated groups
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {groups.length} groups · {groups.reduce(
              (total, group) => total + group.length,
              0,
            )}{" "}
            students
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={copyAll}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium transition hover:bg-gray-50"
          >
            <Copy size={16} />
            Copy all
          </button>

          <button
            onClick={onRegenerate}
            className="flex items-center gap-2 rounded-xl bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            <Shuffle size={16} />
            Regenerate
          </button>
        </div>
      </div>

      {/* Groups */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {groups.map((group, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h3 className="font-semibold">Group {index + 1}</h3>

                <p className="mt-1 text-xs text-gray-500">
                  {group.length} members
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-600">
                <Users size={18} />
              </div>
            </div>

            <div className="max-h-[320px] overflow-y-auto">
              {group.map((student, studentIndex) => (
                <div
                  key={student.id}
                  className="flex items-center gap-4 border-b border-gray-100 px-5 py-3 last:border-0 hover:bg-gray-50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-xs font-medium text-gray-500">
                    {studentIndex + 1}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {student.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {student.rollNumber}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 p-4">
              <button
                onClick={() => copyGroup(group, index + 1)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium transition hover:bg-gray-50"
              >
                <Copy size={15} />
                Copy group
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}