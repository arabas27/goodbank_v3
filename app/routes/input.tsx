import { useFetcher, useActionData, useLoaderData } from "react-router";
import { useMemo, useState, useEffect } from "react";
import {
  TextInput,
  NumberInput,
  SelectInput,
  TextAreaInput,
} from "../components/FormInputs";

type Student = { id: string; name: string; klass?: string };
type ActionData = { error?: string; success?: string } | null;

export async function loader() {
  const students: Student[] = [
    { id: "s1", name: "Aisha Ahmed", klass: "Grade 4" },
    { id: "s2", name: "Budi Santoso", klass: "Grade 5" },
    { id: "s3", name: "Chen Wei", klass: "Grade 4" },
  ];
  return { students };
}

export async function action({ request }: { request: Request }) {
  const form = await request.formData();
  const studentIds = form
    .getAll("studentId")
    .map((v) => String(v).trim())
    .filter(Boolean);
  const type = String(form.get("type") || "").trim();
  const score = String(form.get("score") || "").trim();
  const detail = String(form.get("detail") || "").trim();

  if (!studentIds || studentIds.length === 0)
    return { error: "Please select a student." };
  if (type !== "add" && type !== "minus") return { error: "Invalid type." };
  if (!score || Number.isNaN(Number(score)))
    return { error: "Enter a valid score." };
  if (!detail) return { error: "Please provide details." };

  // TODO: persist to DB or call API. For now return success.
  return { success: "Behavior score recorded." };
}

export function meta() {
  return [{ title: "Student Behavior Input" }];
}

export default function InputPage() {
  const { students } = useLoaderData() as { students: Student[] };
  const serverData = useActionData() as ActionData;
  const fetcher = useFetcher();

  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [score, setScore] = useState("");
  const [detail, setDetail] = useState("");
  const [type, setType] = useState<"add" | "minus">("add");
  const [clientErrors, setClientErrors] = useState<
    Partial<Record<string, string>>
  >({});
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) => s.name.toLowerCase().includes(q) || s.id.includes(q)
    );
  }, [query, students]);

  const classes = useMemo(() => {
    return Array.from(
      new Set(students.map((s) => s.klass).filter(Boolean))
    ) as string[];
  }, [students]);

  const [selectedClass, setSelectedClass] = useState<string>("");
  const [room, setRoom] = useState<string>("");

  // updated filtered respecting class and room filters
  const filteredWithFilters = useMemo(() => {
    const q = query.trim().toLowerCase();
    const roomQ = room.trim().toLowerCase();
    return students.filter((s) => {
      if (selectedClass && s.klass !== selectedClass) return false;
      if (
        roomQ &&
        !((s.klass || "").toLowerCase().includes(roomQ) || s.id.includes(roomQ))
      )
        return false;
      if (!q) return true;
      return s.name.toLowerCase().includes(q) || s.id.includes(q);
    });
  }, [query, students, selectedClass, room]);

  function toggleSelection(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  useEffect(() => {
    if (serverData?.success) {
      setToast(serverData.success);
      setSelected([]);
      setQuery("");
      setScore("");
      setDetail("");
      setType("add");
      setClientErrors({});
      setSelectedClass("");
      setRoom("");
      setTimeout(() => setToast(null), 3000);
    }
  }, [serverData]);

  useEffect(() => {
    if ((fetcher as any).data?.success) {
      setToast((fetcher as any).data.success);
      setTimeout(() => setToast(null), 3000);
    }
  }, [fetcher]);

  function validate() {
    const valid = computeValidity();
    const errors: Partial<Record<string, string>> = {};
    if (!valid) {
      if (!selected || selected.length === 0)
        errors.student = "Select a student.";
      if (!score || Number.isNaN(Number(score)) || Number(score) <= 0)
        errors.score = "Enter a positive number.";
      if (!detail || detail.trim().length < 5)
        errors.detail = "Provide more detail (min 5 chars).";
    }
    setClientErrors(errors);
    return valid;
  }

  function computeValidity() {
    if (!selected || selected.length === 0) return false;
    if (!score || Number.isNaN(Number(score)) || Number(score) <= 0)
      return false;
    if (!detail || detail.trim().length < 5) return false;
    return true;
  }

  function onSubmit(e: any) {
    if (!validate()) {
      e.preventDefault();
      return;
    }
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 to-white p-4 sm:p-6">
      <div className="mx-auto w-full max-w-lg bg-white rounded-2xl shadow-lg p-5 sm:p-6">
        <h1 className="text-2xl font-bold mb-2 text-blue-800">
          Student Behavior
        </h1>
        <p className="text-sm text-blue-600 mb-4">
          Record rewards or deductions quickly on mobile.
        </p>

        {toast && (
          <div className="fixed left-1/2 transform -translate-x-1/2 top-6 z-50">
            <div className="bg-blue-600 text-white px-4 py-2 rounded shadow">
              {toast}
            </div>
          </div>
        )}

        {serverData?.error && (
          <div className="mb-3 text-sm text-red-800 bg-red-100 p-3 rounded">
            {serverData.error}
          </div>
        )}

        <div className="space-y-6">
          <section className="bg-white border border-blue-100 rounded-lg p-4 shadow-sm">
            <label className="block mb-2 text-sm font-medium">
              Search student
            </label>
            <div className="flex flex-col gap-3">
              <div className="flex gap-2">
                <TextInput
                  value={query}
                  onChange={setQuery}
                  placeholder="Search by name or ID"
                  // className="flex-1 rounded-lg border border-blue-100 px-3 py-2 w-full"
                  inputMode="search"
                  ariaLabel="Search students"
                />
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="px-3 rounded-lg bg-blue-50 border border-blue-100 text-blue-700"
                  aria-label="Clear search"
                >
                  Clear
                </button>
              </div>

              <div className="flex gap-2">
                <SelectInput
                  value={selectedClass}
                  onChange={setSelectedClass}
                  options={classes.map((c) => ({ value: c, label: c }))}
                  //   className="flex-1 rounded-lg border border-blue-100 px-3 py-2 bg-white"
                  ariaLabel="Filter by class"
                />
                <TextInput
                  value={room}
                  onChange={setRoom}
                  placeholder="Room (optional)"
                  //   className="w-36 rounded-lg border border-blue-100 px-3 py-2"
                  ariaLabel="Filter by room"
                />
              </div>

              <div className="mt-3 grid gap-2">
                {filteredWithFilters.map((s) => {
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleSelection(s.id)}
                      className={`text-left p-3 rounded-lg border transition-shadow ${
                        selected.includes(s.id)
                          ? "border-blue-600 bg-linear-to-r from-blue-50 to-white shadow-sm"
                          : "border-blue-50 bg-white hover:shadow"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{s.name}</div>
                          <div className="text-xs text-gray-500">
                            {s.klass} • {s.id}
                          </div>
                        </div>
                        {selected.includes(s.id) && (
                          <div className="text-blue-600">Selected</div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            {clientErrors.student && (
              <div className="mt-2 text-xs text-red-600">
                {clientErrors.student}
              </div>
            )}
          </section>

          {selected.length > 0 && (
            <section className="bg-blue-50 border border-blue-100 rounded-lg p-3 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-blue-800">
                  Selected students ({selected.length})
                </div>
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="text-xs text-blue-700 bg-white px-2 py-1 rounded border border-blue-100"
                >
                  Clear
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {selected.map((id) => {
                  const s = students.find((x) => x.id === id);
                  return (
                    <div
                      key={id}
                      className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-blue-100"
                    >
                      <div className="text-sm text-blue-800">
                        {s ? s.name : id}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSelection(id)}
                        className="text-xs text-red-600 pl-2"
                        aria-label={`Remove ${id}`}
                      >
                        ✕
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section className="bg-white border border-blue-100 rounded-lg p-4 shadow-sm">
            <fetcher.Form
              method="post"
              className="space-y-4"
              onSubmit={onSubmit}
            >
              {/* submit multiple studentId fields for multi-select */}
              {selected.map((id) => (
                <input key={id} type="hidden" name="studentId" value={id} />
              ))}

              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <div className="flex gap-3">
                  <label className="flex-1 flex items-center gap-2 rounded-lg px-3 py-2 border border-blue-50">
                    <input
                      className="accent-blue-600"
                      type="radio"
                      name="type"
                      value="add"
                      checked={type === "add"}
                      onChange={() => setType("add")}
                    />
                    <div>
                      <div className="text-sm font-medium">Add</div>
                      <div className="text-xs text-gray-500">Reward</div>
                    </div>
                  </label>
                  <label className="flex-1 flex items-center gap-2 rounded-lg px-3 py-2 border border-blue-50">
                    <input
                      className="accent-blue-500"
                      type="radio"
                      name="type"
                      value="minus"
                      checked={type === "minus"}
                      onChange={() => setType("minus")}
                    />
                    <div>
                      <div className="text-sm font-medium">Minus</div>
                      <div className="text-xs text-gray-500">Deduction</div>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Score</label>
                <NumberInput
                  name="score"
                  value={score}
                  onChange={setScore}
                  placeholder="e.g. 5"
                  className={`w-full rounded-lg border px-3 py-2 ${clientErrors.score ? "border-red-400" : "border-blue-100"}`}
                  ariaInvalid={!!clientErrors.score}
                />
                {clientErrors.score && (
                  <div className="mt-1 text-xs text-red-600">
                    {clientErrors.score}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Detail</label>
                <TextAreaInput
                  name="detail"
                  value={detail}
                  onChange={setDetail}
                  rows={3}
                  placeholder="Describe the behavior (who, what, where)"
                  className={`w-full rounded-lg border px-3 py-2 ${clientErrors.detail ? "border-red-400" : "border-blue-100"}`}
                />
                {clientErrors.detail && (
                  <div className="mt-1 text-xs text-red-600">
                    {clientErrors.detail}
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className={`flex-1 py-3 rounded-lg text-white ${
                    computeValidity()
                      ? "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                  disabled={!computeValidity()}
                >
                  Submit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelected([]);
                    setQuery("");
                    setScore("");
                    setDetail("");
                    setType("add");
                    setClientErrors({});
                  }}
                  className="flex-1 bg-blue-50 text-blue-800 py-3 rounded-lg"
                >
                  Clear
                </button>
              </div>
            </fetcher.Form>
          </section>
        </div>

        <p className="mt-4 text-xs text-gray-500">
          Tap a student to select, then record add/minus scores.
        </p>
      </div>
    </main>
  );
}
