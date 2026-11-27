import { useRef, useState } from "react";
import {
  Upload,
  Users,
  Layers3,
  ArrowUpRight,
  FileSpreadsheet,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  FileCheck,
  X,
} from "lucide-react";

import { parseExcelFile } from "./utils/excelParser";
import { generateGroups } from "./utils/groupGenerator";
import GroupConfiguration from "./components/GroupConfiguration";
import GroupResults from "./components/GroupResults";
import type { Student } from "./types/student";

function App() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [students, setStudents] = useState<Student[]>([]);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [groups, setGroups] = useState<Student[][]>([]);
  const [groupCount, setGroupCount] = useState(0);

  async function handleFile(file: File) {
    setError("");
    setLoading(true);

    const allowedExtensions = [".xlsx", ".xls", ".csv"];

    const extension = file.name
      .toLowerCase()
      .slice(file.name.lastIndexOf("."));

    if (!allowedExtensions.includes(extension)) {
      setError("Please upload an XLSX, XLS or CSV file.");
      setLoading(false);
      return;
    }

    try {
      const parsed = await parseExcelFile(file);

      setStudents(parsed.students);
      setFileName(file.name);

      // Reset previously generated groups when a new roster is uploaded
      setGroups([]);
      setGroupCount(0);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while processing the file.",
      );
    } finally {
      setLoading(false);
    }
  }

  function handleFileInput(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (file) {
      handleFile(file);
    }

    event.target.value = "";
  }

  function removeFile() {
    setStudents([]);
    setFileName("");
    setError("");
    setGroups([]);
    setGroupCount(0);
  }

  function handleGenerate(count: number) {
    const generated = generateGroups(students, count);
    setGroups(generated);
    setGroupCount(count);
  }

  function handleRegenerate() {
    if (students.length > 0 && groupCount > 0) {
      setGroups(generateGroups(students, groupCount));
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] text-[#171717]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[250px] border-r border-gray-200 bg-white px-6 py-7 md:flex md:flex-col">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
            <Layers3 size={20} />
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight">GroupLab</h1>
            <p className="text-xs text-gray-500">Classroom toolkit</p>
          </div>
        </div>

        <div className="mt-12">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-400">
            Workspace
          </p>

          <button className="flex w-full items-center gap-3 rounded-xl bg-gray-100 px-4 py-3 text-sm font-medium">
            <Layers3 size={17} />
            Group Generator
          </button>
        </div>

        <div className="mt-auto rounded-2xl border border-gray-200 bg-gray-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
            <ShieldCheck size={16} />
            Privacy first
          </div>

          <p className="text-xs leading-5 text-gray-500">
            Your spreadsheets are processed locally in your browser.
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="md:ml-[250px]">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5 md:px-10">
          <div>
            <p className="text-sm text-gray-500">Workspace</p>
            <h2 className="mt-1 text-lg font-semibold">Group Generator</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-gray-200 px-4 py-2 text-xs text-gray-500 sm:block">
              Version 1.0
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-sm font-medium text-white">
              G
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="mx-auto max-w-[1100px] px-6 py-10 md:px-10">
          {/* Welcome */}
          <div className="mb-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600">
              <Sparkles size={14} />
              Smart classroom grouping
            </div>

            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Make groups.
              <br />
              <span className="text-gray-400">Not spreadsheets.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-6 text-gray-500">
              Upload your class list and create balanced student groups in
              seconds. No manual sorting. No unnecessary hassle.
            </p>
          </div>

          {/* Stats */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              icon={<Users size={18} />}
              title="Students"
              value={students.length ? String(students.length) : "—"}
              description={
                students.length ? "Students imported" : "Awaiting upload"
              }
            />

            <StatCard
              icon={<Layers3 size={18} />}
              title="Groups"
              value={groups.length ? String(groups.length) : "—"}
              description={
                groups.length ? "Groups generated" : "Not generated yet"
              }
            />

            <StatCard
              icon={<FileSpreadsheet size={18} />}
              title="Source"
              value="Excel"
              description="XLSX · XLS · CSV"
            />
          </div>

          {/* Upload */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Upload class list</h3>

              <p className="mt-1 text-sm text-gray-500">
                Import your students to get started.
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={handleFileInput}
            />

            {!fileName ? (
              <div
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();

                  const file = event.dataTransfer.files[0];

                  if (file) handleFile(file);
                }}
                className="group flex min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-gray-50/70 px-6 text-center transition hover:border-gray-400 hover:bg-gray-50"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm transition group-hover:scale-105">
                  <Upload size={22} className="text-gray-700" />
                </div>

                <h4 className="font-medium">Drop your Excel file here</h4>

                <p className="mt-2 text-sm text-gray-500">
                  or browse files from your device
                </p>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-6 flex items-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800"
                >
                  Upload file
                  <ChevronRight size={16} />
                </button>

                <p className="mt-4 text-xs text-gray-400">
                  Supports XLSX, XLS and CSV files
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-green-200 bg-green-50/50 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                      <FileCheck size={22} />
                    </div>

                    <div>
                      <h4 className="font-medium">{fileName}</h4>

                      <p className="mt-1 text-sm text-gray-500">
                        {students.length} students successfully imported
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={removeFile}
                    className="rounded-lg p-2 text-gray-500 transition hover:bg-white hover:text-red-500"
                    title="Remove file"
                  >
                    <X size={18} />
                  </button>
                </div>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium transition hover:bg-gray-50"
                >
                  Replace file
                </button>
              </div>
            )}

            {loading && (
              <p className="mt-4 text-sm text-gray-500">
                Processing spreadsheet...
              </p>
            )}

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>

          {/* Format */}
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 md:flex-row md:items-center">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <FileSpreadsheet size={20} />
            </div>

            <div>
              <h4 className="text-sm font-medium">Spreadsheet format</h4>

              <p className="mt-1 text-sm text-gray-500">
                Column 1: Roll number · Column 2: Student name
              </p>
            </div>

            <div className="md:ml-auto">
              <div className="flex items-center gap-2 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
                <ArrowUpRight size={14} />
                Flexible column mapping coming soon
              </div>
            </div>
          </div>

          {/* Student Preview */}
          {students.length > 0 && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                <div>
                  <h3 className="font-semibold">Student preview</h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Showing imported students
                  </p>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium">
                  {students.length} students
                </span>
              </div>

              <div className="max-h-[400px] overflow-auto">
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-6 py-4">#</th>
                      <th className="px-6 py-4">Roll number</th>
                      <th className="px-6 py-4">Name</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student, index) => (
                      <tr
                        key={student.id}
                        className="border-t border-gray-100 transition hover:bg-gray-50"
                      >
                        <td className="px-6 py-4 text-gray-400">
                          {index + 1}
                        </td>

                        <td className="px-6 py-4 font-medium">
                          {student.rollNumber}
                        </td>

                        <td className="px-6 py-4">{student.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Group Configuration */}
          {students.length > 0 && (
            <GroupConfiguration
              studentCount={students.length}
              onGenerate={handleGenerate}
            />
          )}

          {/* Group Results */}
          {groups.length > 0 && (
            <GroupResults
              groups={groups}
              onRegenerate={handleRegenerate}
            />
          )}

          {/* Footer */}
          <footer className="mt-10 flex flex-col justify-between gap-3 border-t border-gray-200 pt-6 text-xs text-gray-400 sm:flex-row">
            <p>GroupLab · Classroom group generator</p>
            <p>Simple. Fair. Efficient.</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-600">
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-semibold">{value}</h3>

      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

export default App;