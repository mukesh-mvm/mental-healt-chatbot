import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full h-16 bg-gray-800 text-white flex items-center justify-between px-6 relative">
      
      {/* LEFT : TITLE */}
      <h1 className="text-xl font-bold">
        🧠 Mental Health AI Journal chatbot
      </h1>

      {/* RIGHT END : DESKTOP LINKS */}
      <nav className="hidden md:flex gap-6 font-medium">
        <Link to="/" className="hover:text-yellow-500">Home</Link>
        <Link to="/journal" className="hover:text-yellow-500">Journal</Link>
        <Link to="/chat" className="hover:text-yellow-500">Chatbot</Link>
        <Link to="/dashboard" className="hover:text-yellow-500">Dashboard</Link>
        <Link to="/login" className="hover:text-yellow-500">Login</Link>
        <Link to="/Signup" className="hover:text-yellow-500">Signup</Link>
      </nav>

      {/* RIGHT END : HAMBURGER (MOBILE ONLY) */}
      <button
        className="block md:hidden text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* MOBILE MENU */}
      {open && (
        <div className="absolute top-16 right-0 w-52 bg-gray-700 md:hidden">
          <nav className="flex flex-col gap-4 px-4 py-4">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/journal" onClick={() => setOpen(false)}>Journal</Link>
            <Link to="/chat" onClick={() => setOpen(false)}>Chatbot</Link>
            <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
            <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
