import { Link } from "react-router-dom";


function Home() {
  return (
     <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-lg text-center">
        <h1 className="text-3xl font-bold mb-4">
          Welcome to 🧠 MindCare
        </h1>

        <p className="text-gray-600 mb-6">
          A Mental Health AI Journal Chatbot that helps you reflect, track moods,
          and talk to an AI companion whenever you feel overwhelmed.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/Chat"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Start Journaling
          </Link>

          <Link
            to="/chat"
            className="border border-indigo-600 text-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-50"
          >
            Talk to AI
          </Link>
        </div>
      </div>
    </div>
   
  );
}

export default Home;
