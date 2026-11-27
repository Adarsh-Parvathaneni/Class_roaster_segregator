import { useState } from "react";
import { Users, Layers3, Shuffle } from "lucide-react";

interface Props {
  studentCount: number;
  onGenerate: (groupCount: number) => void;
  darkMode?: boolean;
}

export default function GroupConfiguration({
  studentCount,
  onGenerate,
  darkMode = false,
}: Props) {
  const [mode, setMode] = useState<"groups" | "size">("groups");
  const [value, setValue] = useState(4);

  const calculatedGroupCount =
    mode === "groups"
      ? value
      : Math.ceil(studentCount / Math.max(1, value));

  const cardBase = darkMode
    ? "border-gray-700 bg-[#1a1a1a] text-white"
    : "border-gray-200 bg-white text-gray-900";

  const selectedCard = darkMode
    ? "border-white bg-[#262626]"
    : "border-black bg-gray-50";

  const unselectedCard = darkMode
    ? "border-gray-700 hover:bg-[#252525]"
    : "border-gray-200 hover:bg-gray-50";

  const mutedText = darkMode ? "text-gray-400" : "text-gray-500";

  return (
    <div
      className={`mt-8 rounded-2xl border p-6 shadow-sm transition-colors md:p-8 ${
        darkMode
          ? "border-gray-800 bg-[#171717] text-white"
          : "border-gray-200 bg-white text-gray-900"
      }`}
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Group configuration</h3>

        <p className={`mt-1 text-sm ${mutedText}`}>
          Decide how you'd like your class to be divided.
        </p>
      </div>

      {/* Mode */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={() => {
            setMode("groups");
            setValue(4);
          }}
          className={`rounded-xl border p-4 text-left transition-all ${
            mode === "groups"
              ? selectedCard
              : `${cardBase} ${unselectedCard}`
          }`}
        >
          <Layers3
            size={20}
            className={`mb-3 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          />

          <p className="text-sm font-medium">Number of groups</p>

          <p className={`mt-1 text-xs ${mutedText}`}>
            Divide the class into a set number of groups.
          </p>
        </button>

        <button
          onClick={() => {
            setMode("size");
            setValue(5);
          }}
          className={`rounded-xl border p-4 text-left transition-all ${
            mode === "size"
              ? selectedCard
              : `${cardBase} ${unselectedCard}`
          }`}
        >
          <Users
            size={20}
            className={`mb-3 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          />

          <p className="text-sm font-medium">Students per group</p>

          <p className={`mt-1 text-xs ${mutedText}`}>
            Set the desired size of each group.
          </p>
        </button>
      </div>

      {/* Input */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          {mode === "groups" ? "Number of groups" : "Students per group"}
        </label>

        <input
          type="number"
          min="1"
          max={studentCount}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className={`w-full rounded-xl border px-4 py-3 outline-none transition sm:max-w-[200px] ${
            darkMode
              ? "border-gray-700 bg-[#222222] text-white focus:border-white"
              : "border-gray-200 bg-white text-gray-900 focus:border-black"
          }`}
        />
      </div>

      {/* Summary */}
      <div
        className={`mt-5 rounded-xl p-4 ${
          darkMode ? "bg-[#222222]" : "bg-gray-50"
        }`}
      >
        <p
          className={`text-sm ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <span className="font-medium">{studentCount}</span> students will be
          distributed into approximately{" "}
          <span className="font-medium">{calculatedGroupCount}</span> groups.
        </p>
      </div>

      {/* Generate */}
      <button
        disabled={
          value <= 0 ||
          value > studentCount ||
          !Number.isInteger(value)
        }
        onClick={() => onGenerate(calculatedGroupCount)}
        className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-medium transition sm:w-auto ${
          darkMode
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-black text-white hover:bg-gray-800"
        } disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <Shuffle size={17} />
        Generate groups
      </button>
    </div>
  );
}