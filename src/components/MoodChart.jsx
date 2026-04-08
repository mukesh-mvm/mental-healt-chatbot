import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Pie } from "react-chartjs-2";
import { baserul } from "./helper/Helper";

ChartJS.register(ArcElement, Tooltip, Legend);

function MoodChart() {
  const [journals, setJournals] = useState([]);

  console.log("Rendering MoodChart, journals state:", journals)

  useEffect(() => {
    fetch(`${baserul}/journals`)
      .then((res) => res.json())
      .then((data) => setJournals(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  const moodCounts = journals.reduce((acc, j) => {
    acc[j.mood] = (acc[j.mood] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(moodCounts),
    datasets: [
      {
        label: "Mood Distribution",
        data: Object.values(moodCounts),
        backgroundColor: ["#4ade80", "#60a5fa", "#facc15", "#f87171", "#9CA3AF"],
        borderWidth: 1
      }
    ]
  };

  return (
    <div className="bg-white max-w-md w-full p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-center mb-4">📊 Mood Chart</h2>
      {journals.length === 0 ? (
        <p className="text-center text-gray-500">No journal entries yet</p>
      ) : (
        <Pie data={data} />
      )}
    </div>
  );
}

export default MoodChart;