import { useState } from "react";
import { Users, Layers3, Shuffle } from "lucide-react";

interface Props {
  studentCount: number;
  onGenerate: (groupCount: number) => void;
}

export default function GroupConfiguration({
  studentCount,
  onGenerate,
}: Props) {
  const [mode, setMode] = useState<"groups" | "size">("groups");
  const [value, setValue] = useState(4);

  const calculatedGroupCount =
    mode === "groups"
      ? value
      : Math.ceil(studentCount / Math.max(1, value));

  return (
    <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Group configuration</h3>

        <p className="mt-1 text-sm text-gray-500">
          Decide how you'd like your class to be divided.
        </p>
      </div>

      {/* Mode */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <button
          onClick={() => {
            setMode("groups");
            setValue(4);
          }}
          className={`rounded-xl border p-4 text-left transition ${
            mode === "groups"
              ? "border-black bg-gray-50"
              : "border-gray-200 hover:bg-gray-50"
          }`}
        >
          <Layers3 size={20} className="mb-3" />

          <p className="text-sm font-medium">Number of groups</p>

          <p className="mt-1 text-xs text-gray-500">
            Divide the class into a set number of groups.
          </p>
        </button>

        <button
          onClick={() => {
            setMode("size");
            setValue(5);
          }}
          className={`rounded-xl border p-4 text-left transition ${
            mode === "size"
              ? "border-black bg-gray-50"
              : "border-gray-200 hover:bg-gray-50"
          }`}
        >
          <Users size={20} className="mb-3" />

          <p className="text-sm font-medium">Students per group</p>

          <p className="mt-1 text-xs text-gray-500">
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
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-black sm:max-w-[200px]"
        />
      </div>

      {/* Summary */}
      <div className="mt-5 rounded-xl bg-gray-50 p-4">
        <p className="text-sm text-gray-600">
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
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-3.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
      >
        <Shuffle size={17} />
        Generate groups
      </button>
    </div>
  );
}