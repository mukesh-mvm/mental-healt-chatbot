import { useState } from "react";
import JournalForm from "../components/JournalForm";
import MoodChart from "../components/MoodChart";
import { baserul } from "../components/helper/Helper";
function Journal() {
  const [journalText, setJournalText] = useState("");
  const [mood, setMood] = useState("Happy");

  const saveJournal = async () => {
    if (!journalText.trim()) {
      alert("Please write something");
      return;
    }

    try {
      await fetch(`${baserul}/journal`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: journalText,
          mood
        })
      });

      alert("Journal Saved");
      setJournalText("");
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to from-indigo-100 to-purple-200">
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg text-center">
        <h2 className="text-2xl font-bold mb-4">
          🧠 Mental Health Journal
        </h2>

        <textarea
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          rows="4"
          placeholder="Write how you feel today..."
          value={journalText}
          onChange={(e) => setJournalText(e.target.value)}
        />

        <select
          className="w-full p-2 border rounded-lg mb-4"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        >
          <option value="Happy">😊 Happy</option>
          <option value="Sad">😔 Sad</option>
          <option value="Anxious">😟 Anxious</option>
          <option value="Calm">😌 Calm</option>
        </select>

        <button
          type="button"
          onClick={saveJournal}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Save Journal
        </button>
      </div>
      <JournalForm />
      <MoodChart />
    </div>
  );
}

export default Journal;
