import { useLoaderData } from "react-router";
import { useMemo, useState } from "react";
import { TextInput, SelectInput } from "../components/FormInputs";

type Score = {
  id: string;
  studentId: string;
  studentName: string;
  type: "add" | "minus";
  score: number;
  detail: string;
  date: string; // ISO
};

export async function loader() {
  const scores: Score[] = [
    {
      id: "r1",
      studentId: "s1",
      studentName: "Aisha Ahmed",
      type: "add",
      score: 5,
      detail: "Helped tidy classroom",
      date: "2025-12-20",
    },
    {
      id: "r2",
      studentId: "s2",
      studentName: "Budi Santoso",
      type: "minus",
      score: 2,
      detail: "Late to class",
      date: "2025-12-21",
    },
    {
      id: "r3",
      studentId: "s3",
      studentName: "Chen Wei",
      type: "add",
      score: 3,
      detail: "Excellent participation",
      date: "2025-12-22",
    },
  ];

  const students = Array.from(
    new Map(
      scores.map((s) => [s.studentId, { id: s.studentId, name: s.studentName }])
    ).values()
  );

  return { scores, students };
}

export function meta() {
  return [{ title: "Score Viewer" }];
}

export default function ScoreViewer() {
  const { scores } = useLoaderData() as { scores: Score[] };
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return scores.filter((s) => {
      if (typeFilter && s.type !== typeFilter) return false;
      if (!q) return true;
      return (
        s.studentName.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.detail.toLowerCase().includes(q)
      );
    });
  }, [scores, query, typeFilter]);

  const totals = useMemo(() => {
    const map = new Map<string, { name: string; total: number }>();
    for (const s of scores) {
      const cur = map.get(s.studentId) || { name: s.studentName, total: 0 };
      cur.total += s.type === "add" ? s.score : -s.score;
      map.set(s.studentId, cur);
    }
    return map;
  }, [scores]);

  return (
    <main className="min-h-screen bg-linear-to-b from-blue-50 to-white p-4 sm:p-6">
      <div className="mx-auto w-full max-w-2xl bg-white rounded-2xl shadow-lg p-5 sm:p-6">
        <h1 className="text-2xl font-bold mb-2 text-blue-800">Scores</h1>
        <p className="text-sm text-blue-600 mb-4">
          Browse recent behavior scores.
        </p>

        <section className="space-y-4 mb-4">
          <div className="flex gap-2">
            <TextInput
              value={query}
              onChange={setQuery}
              placeholder="Search name, id or detail"
              inputMode="search"
              ariaLabel="Search scores"
            />
            <SelectInput
              value={typeFilter}
              onChange={setTypeFilter}
              options={[
                { value: "", label: "All" },
                { value: "add", label: "Add (reward)" },
                { value: "minus", label: "Minus (deduction)" },
              ]}
              ariaLabel="Filter by type"
            />
          </div>
        </section>

        <section className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-sm text-gray-500">No records found.</div>
          ) : (
            filtered.map((r) => (
              <div
                key={r.id}
                className="bg-white border border-blue-100 rounded-lg p-3 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium text-blue-800">
                      {r.studentName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {r.studentId} • {r.date}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-lg font-semibold ${r.type === "add" ? "text-green-600" : "text-red-600"}`}
                    >
                      {r.type === "add" ? "+" : "-"}
                      {r.score}
                    </div>
                    <div className="text-xs text-gray-500">
                      {r.type === "add" ? "Reward" : "Deduction"}
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-700">{r.detail}</div>
              </div>
            ))
          )}
        </section>

        <section className="mt-6 bg-blue-50 border border-blue-100 rounded-lg p-3">
          <div className="text-sm font-medium text-blue-800 mb-2">Totals</div>
          <div className="flex flex-wrap gap-2">
            {Array.from(totals.entries()).map(([id, cur]) => (
              <div
                key={id}
                className="bg-white px-3 py-1 rounded-full border border-blue-100"
              >
                <div className="text-sm text-blue-800">{cur.name}</div>
                <div className="text-xs text-gray-500">
                  {cur.total >= 0 ? "+" : ""}
                  {cur.total}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
