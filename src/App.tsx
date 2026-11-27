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
  Moon,
  Sun,
  Pencil,
  Trash2,
  Plus,
  Save,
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

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("grouplab-theme") === "dark";
  });

  // Editing student
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRoll, setEditRoll] = useState("");
  const [editName, setEditName] = useState("");

  // Adding student
  const [addingStudent, setAddingStudent] = useState(false);
  const [newRoll, setNewRoll] = useState("");
  const [newName, setNewName] = useState("");

  function toggleTheme() {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    localStorage.setItem("grouplab-theme", nextTheme ? "dark" : "light");
  }

  const theme = darkMode
    ? {
        page: "bg-[#111111] text-white",
        sidebar: "bg-[#181818] border-[#2a2a2a]",
        card: "bg-[#1b1b1b] border-[#2a2a2a]",
        secondary: "bg-[#222222] border-[#303030]",
        muted: "text-gray-400",
        subtle: "text-gray-500",
        border: "border-[#2a2a2a]",
        tableHead: "bg-[#222222] text-gray-400",
        hover: "hover:bg-[#242424]",
        button: "bg-white text-black hover:bg-gray-200",
        iconBox: "bg-[#242424] text-gray-300",
        dropzone: "bg-[#1a1a1a] border-[#333333] hover:border-gray-500",
      }
    : {
        page: "bg-[#f7f7f8] text-[#171717]",
        sidebar: "bg-white border-gray-200",
        card: "bg-white border-gray-200",
        secondary: "bg-gray-50 border-gray-200",
        muted: "text-gray-500",
        subtle: "text-gray-400",
        border: "border-gray-200",
        tableHead: "bg-gray-50 text-gray-500",
        hover: "hover:bg-gray-50",
        button: "bg-black text-white hover:bg-gray-800",
        iconBox: "bg-gray-50 text-gray-600",
        dropzone:
          "bg-gray-50/70 border-gray-200 hover:border-gray-400 hover:bg-gray-50",
      };

  function clearGroups() {
    setGroups([]);
    setGroupCount(0);
  }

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
      clearGroups();
      setEditingId(null);
      setAddingStudent(false);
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
    clearGroups();
    setEditingId(null);
    setAddingStudent(false);
  }

  // Edit student
  function startEditing(student: Student) {
    setEditingId(student.id);
    setEditRoll(student.rollNumber);
    setEditName(student.name);
    setAddingStudent(false);
  }

  function saveEdit() {
    if (!editRoll.trim() || !editName.trim()) {
      setError("Roll number and name cannot be empty.");
      return;
    }

    setStudents((previous) =>
      previous.map((student) =>
        student.id === editingId
          ? {
              ...student,
              rollNumber: editRoll.trim(),
              name: editName.trim(),
            }
          : student,
      ),
    );

    setEditingId(null);
    setError("");
    clearGroups();
  }

  function cancelEdit() {
    setEditingId(null);
    setEditRoll("");
    setEditName("");
  }

  // Delete student
  function deleteStudent(studentId: string) {
    const confirmed = window.confirm(
      "Are you sure you want to remove this student?",
    );

    if (!confirmed) return;

    setStudents((previous) =>
      previous.filter((student) => student.id !== studentId),
    );

    if (editingId === studentId) {
      setEditingId(null);
    }

    clearGroups();
  }

  // Add student
  function saveNewStudent() {
    if (!newRoll.trim() || !newName.trim()) {
      setError("Please enter both the roll number and name.");
      return;
    }

    const newStudent: Student = {
      id: crypto.randomUUID(),
      rollNumber: newRoll.trim(),
      name: newName.trim(),
    };

    setStudents((previous) => [...previous, newStudent]);

    setNewRoll("");
    setNewName("");
    setAddingStudent(false);
    setError("");
    clearGroups();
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
    <div className={`min-h-screen transition-colors duration-300 ${theme.page}`}>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 hidden h-screen w-[250px] border-r px-6 py-7 md:flex md:flex-col ${theme.sidebar}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white">
            <Layers3 size={20} />
          </div>

          <div>
            <h1 className="text-lg font-semibold tracking-tight">GroupLab</h1>
            <p className={`text-xs ${theme.muted}`}>Classroom toolkit</p>
          </div>
        </div>

        <div className="mt-12">
          <p
            className={`mb-3 text-xs font-medium uppercase tracking-wider ${theme.subtle}`}
          >
            Workspace
          </p>

          <button
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
              darkMode ? "bg-[#252525]" : "bg-gray-100"
            }`}
          >
            <Layers3 size={17} />
            Group Generator
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`mt-3 flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
              darkMode
                ? "bg-[#222222] text-gray-200 hover:bg-[#2a2a2a]"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            <span className="flex items-center gap-3">
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
              {darkMode ? "Light mode" : "Dark mode"}
            </span>
          </button>
        </div>

        <div className={`mt-auto rounded-2xl border p-4 ${theme.secondary}`}>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium">
            <ShieldCheck size={16} />
            Privacy first
          </div>

          <p className={`text-xs leading-5 ${theme.muted}`}>
            Your spreadsheets are processed locally in your browser.
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="md:ml-[250px]">
        {/* Header */}
        <header
          className={`flex items-center justify-between border-b px-6 py-5 md:px-10 ${theme.sidebar}`}
        >
          <div>
            <p className={`text-sm ${theme.muted}`}>Workspace</p>
            <h2 className="mt-1 text-lg font-semibold">Group Generator</h2>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`hidden rounded-full border px-4 py-2 text-xs sm:block ${theme.border} ${theme.muted}`}
            >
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
            <div
              className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${theme.card} ${theme.muted}`}
            >
              <Sparkles size={14} />
              Smart classroom grouping
            </div>

            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Make groups.
              <br />
              <span className={theme.subtle}>Not spreadsheets.</span>
            </h1>

            <p className={`mt-4 max-w-lg text-sm leading-6 ${theme.muted}`}>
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
              theme={theme}
            />

            <StatCard
              icon={<Layers3 size={18} />}
              title="Groups"
              value={groups.length ? String(groups.length) : "—"}
              description={
                groups.length ? "Groups generated" : "Not generated yet"
              }
              theme={theme}
            />

            <StatCard
              icon={<FileSpreadsheet size={18} />}
              title="Source"
              value="Excel"
              description="XLSX · XLS · CSV"
              theme={theme}
            />
          </div>

          {/* Upload */}
          <div className={`rounded-2xl border p-6 shadow-sm md:p-8 ${theme.card}`}>
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Upload class list</h3>

              <p className={`mt-1 text-sm ${theme.muted}`}>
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
                className={`group flex min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 text-center transition ${theme.dropzone}`}
              >
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border shadow-sm transition group-hover:scale-105 ${theme.card}`}
                >
                  <Upload size={22} />
                </div>

                <h4 className="font-medium">Drop your Excel file here</h4>

                <p className={`mt-2 text-sm ${theme.muted}`}>
                  or browse files from your device
                </p>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className={`mt-6 flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${theme.button}`}
                >
                  Upload file
                  <ChevronRight size={16} />
                </button>

                <p className={`mt-4 text-xs ${theme.subtle}`}>
                  Supports XLSX, XLS and CSV files
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-700">
                      <FileCheck size={22} />
                    </div>

                    <div>
                      <h4 className="font-medium">{fileName}</h4>

                      <p className={`mt-1 text-sm ${theme.muted}`}>
                        {students.length} students currently in roster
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
                  className={`mt-5 rounded-xl border px-4 py-2 text-sm font-medium transition ${theme.card} ${theme.hover}`}
                >
                  Replace file
                </button>
              </div>
            )}

            {loading && (
              <p className={`mt-4 text-sm ${theme.muted}`}>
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
          <div
            className={`mt-6 flex flex-col gap-4 rounded-2xl border p-5 md:flex-row md:items-center ${theme.card}`}
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-600">
              <FileSpreadsheet size={20} />
            </div>

            <div>
              <h4 className="text-sm font-medium">Spreadsheet format</h4>

              <p className={`mt-1 text-sm ${theme.muted}`}>
                Column 1: Roll number · Column 2: Student name
              </p>
            </div>

            <div className="md:ml-auto">
              <div
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${theme.secondary} ${theme.muted}`}
              >
                <ArrowUpRight size={14} />
                Flexible column mapping coming soon
              </div>
            </div>
          </div>

          {/* Student Preview */}
          {students.length > 0 && (
            <div
              className={`mt-8 overflow-hidden rounded-2xl border shadow-sm ${theme.card}`}
            >
              {/* Preview Header */}
              <div
                className={`flex flex-col gap-4 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between ${theme.border}`}
              >
                <div>
                  <h3 className="font-semibold">Student preview</h3>

                  <p className={`mt-1 text-sm ${theme.muted}`}>
                    Edit, remove or add students to your roster
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${theme.secondary}`}
                  >
                    {students.length} students
                  </span>

                  <button
                    onClick={() => {
                      setAddingStudent(!addingStudent);
                      setEditingId(null);
                      setError("");
                    }}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      darkMode
                        ? "bg-white text-black hover:bg-gray-200"
                        : "bg-black text-white hover:bg-gray-800"
                    }`}
                  >
                    <Plus size={16} />
                    Add student
                  </button>
                </div>
              </div>

              {/* Add Student Form */}
              {addingStudent && (
                <div
                  className={`border-b p-5 ${theme.border} ${
                    darkMode ? "bg-[#222222]" : "bg-gray-50"
                  }`}
                >
                  <h4 className="mb-4 text-sm font-medium">New student</h4>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      placeholder="Roll number"
                      value={newRoll}
                      onChange={(e) => setNewRoll(e.target.value)}
                      className={`rounded-xl border px-4 py-3 text-sm outline-none ${
                        darkMode
                          ? "border-gray-700 bg-[#171717] text-white focus:border-white"
                          : "border-gray-200 bg-white text-gray-900 focus:border-black"
                      }`}
                    />

                    <input
                      placeholder="Student name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className={`rounded-xl border px-4 py-3 text-sm outline-none ${
                        darkMode
                          ? "border-gray-700 bg-[#171717] text-white focus:border-white"
                          : "border-gray-200 bg-white text-gray-900 focus:border-black"
                      }`}
                    />
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={saveNewStudent}
                      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium ${
                        darkMode
                          ? "bg-white text-black hover:bg-gray-200"
                          : "bg-black text-white hover:bg-gray-800"
                      }`}
                    >
                      <Save size={15} />
                      Save student
                    </button>

                    <button
                      onClick={() => {
                        setAddingStudent(false);
                        setNewRoll("");
                        setNewName("");
                      }}
                      className={`rounded-xl border px-4 py-2.5 text-sm ${theme.border}`}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Table */}
              <div className="max-h-[500px] overflow-auto">
                <table className="w-full text-left text-sm">
                  <thead className={`sticky top-0 ${theme.tableHead}`}>
                    <tr>
                      <th className="px-5 py-4">#</th>
                      <th className="px-5 py-4">Roll number</th>
                      <th className="px-5 py-4">Name</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {students.map((student, index) => (
                      <tr
                        key={student.id}
                        className={`border-t transition ${theme.border} ${theme.hover}`}
                      >
                        <td className={`px-5 py-4 ${theme.subtle}`}>
                          {index + 1}
                        </td>

                        {/* Editing */}
                        {editingId === student.id ? (
                          <>
                            <td className="px-5 py-3">
                              <input
                                value={editRoll}
                                onChange={(e) => setEditRoll(e.target.value)}
                                className={`w-full rounded-lg border px-3 py-2 outline-none ${
                                  darkMode
                                    ? "border-gray-700 bg-[#222222] text-white focus:border-white"
                                    : "border-gray-200 bg-white focus:border-black"
                                }`}
                              />
                            </td>

                            <td className="px-5 py-3">
                              <input
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className={`w-full rounded-lg border px-3 py-2 outline-none ${
                                  darkMode
                                    ? "border-gray-700 bg-[#222222] text-white focus:border-white"
                                    : "border-gray-200 bg-white focus:border-black"
                                }`}
                              />
                            </td>

                            <td className="px-5 py-3">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={saveEdit}
                                  title="Save changes"
                                  className="rounded-lg bg-green-500/10 p-2 text-green-600 hover:bg-green-500/20"
                                >
                                  <Save size={16} />
                                </button>

                                <button
                                  onClick={cancelEdit}
                                  title="Cancel"
                                  className={`rounded-lg p-2 ${theme.hover} ${theme.muted}`}
                                >
                                  <X size={16} />
                                </button>
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-5 py-4 font-medium">
                              {student.rollNumber}
                            </td>

                            <td className="px-5 py-4">{student.name}</td>

                            <td className="px-5 py-4">
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => startEditing(student)}
                                  title="Edit student"
                                  className={`rounded-lg p-2 transition ${
                                    darkMode
                                      ? "text-gray-400 hover:bg-[#333333] hover:text-white"
                                      : "text-gray-500 hover:bg-gray-100 hover:text-black"
                                  }`}
                                >
                                  <Pencil size={16} />
                                </button>

                                <button
                                  onClick={() => deleteStudent(student.id)}
                                  title="Remove student"
                                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-500/10"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </>
                        )}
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
              darkMode={darkMode}
            />
          )}

          {/* Group Results */}
          {groups.length > 0 && (
            <GroupResults
              groups={groups}
              onRegenerate={handleRegenerate}
              darkMode={darkMode}
            />
          )}

          {/* Footer */}
          <footer
            className={`mt-10 flex flex-col justify-between gap-3 border-t pt-6 text-xs sm:flex-row ${theme.border} ${theme.subtle}`}
          >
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
  theme,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  theme: {
    card: string;
    muted: string;
    iconBox: string;
  };
}) {
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${theme.card}`}>
      <div className="flex items-center justify-between">
        <p className={`text-sm ${theme.muted}`}>{title}</p>

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl ${theme.iconBox}`}
        >
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-semibold">{value}</h3>

      <p className={`mt-1 text-xs ${theme.muted}`}>{description}</p>
    </div>
  );
}

export default App;