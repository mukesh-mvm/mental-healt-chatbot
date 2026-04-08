import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { useEffect, useState } from "react";
import { baserul } from "../components/helper/Helper";

const COLORS = ["#6366F1", "#EF4444", "#F59E0B", "#10B981"];

function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`${baserul}/journals`)
      .then((res) => res.json())
      .then((journals) => {
        const moodCount = {};

        console.log("Fetched journals:", journals); 

        journals.forEach((j) => {
          moodCount[j.mood] = (moodCount[j.mood] || 0) + 1;
        });

        const chartData = Object.keys(moodCount).map((mood) => ({
          name: mood,
          value: moodCount[mood]
        }));

        setData(chartData);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center flex items-center justify-center mb-4">
          📊 Mood Analytics Dashboard
        </h2>

        {data.length === 0 ? (
          <p className="text-center text-gray-500">
            No journal data available
          </p>
        ) : (
          <PieChart width={350} height={300}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        )}
      </div>
      
    </div>
    
  );
}

export default Dashboard;
