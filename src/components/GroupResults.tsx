import { Copy, Shuffle, Users } from "lucide-react";
import type { Student } from "../types/student";

interface Props {
  groups: Student[][];
  onRegenerate: () => void;
  darkMode?: boolean;
}

export default function GroupResults({
  groups,
  onRegenerate,
  darkMode = false,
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

  const mutedText = darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div className="mt-10">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2
            className={`text-2xl font-semibold tracking-tight ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Generated groups
          </h2>

          <p className={`mt-2 text-sm ${mutedText}`}>
            {groups.length} groups ·{" "}
            {groups.reduce(
              (total, group) => total + group.length,
              0,
            )}{" "}
            students
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Copy All */}
          <button
            onClick={copyAll}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
              darkMode
                ? "border-gray-700 bg-[#1a1a1a] text-white hover:bg-[#262626]"
                : "border-gray-200 bg-white text-gray-900 hover:bg-gray-50"
            }`}
          >
            <Copy size={16} />
            Copy all
          </button>

          {/* Regenerate */}
          <button
            onClick={onRegenerate}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              darkMode
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-black text-white hover:bg-gray-800"
            }`}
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
            className={`overflow-hidden rounded-2xl border shadow-sm transition-colors ${
              darkMode
                ? "border-gray-800 bg-[#171717]"
                : "border-gray-200 bg-white"
            }`}
          >
            {/* Group Header */}
            <div
              className={`flex items-center justify-between border-b px-5 py-4 ${
                darkMode ? "border-gray-800" : "border-gray-100"
              }`}
            >
              <div>
                <h3
                  className={`font-semibold ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  Group {index + 1}
                </h3>

                <p className={`mt-1 text-xs ${mutedText}`}>
                  {group.length} members
                </p>
              </div>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                  darkMode
                    ? "bg-[#252525] text-gray-300"
                    : "bg-gray-50 text-gray-600"
                }`}
              >
                <Users size={18} />
              </div>
            </div>

            {/* Student List */}
            <div
              className={`max-h-[320px] overflow-y-auto ${
                darkMode ? "dark-scrollbar" : ""
              }`}
            >
              {group.map((student, studentIndex) => (
                <div
                  key={student.id}
                  className={`flex items-center gap-4 border-b px-5 py-3 transition-colors last:border-0 ${
                    darkMode
                      ? "border-gray-800 hover:bg-[#222222]"
                      : "border-gray-100 hover:bg-gray-50"
                  }`}
                >
                  {/* Number */}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-medium ${
                      darkMode
                        ? "bg-[#252525] text-gray-300"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {studentIndex + 1}
                  </span>

                  {/* Student */}
                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-medium ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {student.name}
                    </p>

                    <p className={`mt-1 text-xs ${mutedText}`}>
                      {student.rollNumber}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Copy Group */}
            <div
              className={`border-t p-4 ${
                darkMode ? "border-gray-800" : "border-gray-100"
              }`}
            >
              <button
                onClick={() => copyGroup(group, index + 1)}
                className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                  darkMode
                    ? "border-gray-700 bg-[#1a1a1a] text-white hover:bg-[#252525]"
                    : "border-gray-200 text-gray-900 hover:bg-gray-50"
                }`}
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