import { useEffect, useState } from "react";
import { baserul } from "./helper/Helper";

function JournalForm() {
  const [journals, setJournals] = useState([]);

  useEffect(() => {
    fetch(`${baserul}/journals`)
      .then((res) => res.json())
      .then((data) => setJournals(data.reverse()))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className="bg-white w-full max-w-2xl p-6 rounded-xl shadow-lg">
      <h2 className="text-3xl font-extrabold text-center mb-6">
        📖 Journal Entries
      </h2>

      {journals.length === 0 ? (
        <p className="text-center text-gray-500">No journal entries yet</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {journals.map((j, i) => (
            <div key={i} className="border p-3 rounded-lg bg-gray-50">
              <p className="text-sm mb-1">{j.text}</p>
              <span className="text-xs text-gray-600">Mood: {j.mood}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JournalForm;