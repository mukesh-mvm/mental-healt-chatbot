import { Link,useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
 const navigate = useNavigate();
  // ✅ Get user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
        window.location.href = "/";
    
  };

  return (
    <header className="w-full h-16 bg-gray-800 text-white flex items-center justify-between px-6 relative">
      
      {/* LEFT */}
      <h1 className="text-xl font-bold">
        🧠 Mental Health AI Journal chatbot
      </h1>

      {/* DESKTOP */}
      <nav className="hidden md:flex gap-6 font-medium items-center">
        <Link to="/" className="hover:text-yellow-500">Home</Link>
        <Link to="/journal" className="hover:text-yellow-500">Journal</Link>
        <Link to="/chat" className="hover:text-yellow-500">Chatbot</Link>
        <Link to="/dashboard" className="hover:text-yellow-500">Dashboard</Link>

        {/* ✅ CONDITIONAL UI */}
        {user ? (
          <>
            <span className="text-yellow-400 font-semibold">
              👋 {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-yellow-500">Login</Link>
            <Link to="/signup" className="hover:text-yellow-500">Signup</Link>
          </>
        )}
      </nav>

      {/* MOBILE BUTTON */}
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

            {/* ✅ MOBILE CONDITIONAL */}
            {user ? (
              <>
                <span className="text-yellow-400">
                  👋 {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 px-3 py-1 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link to="/signup" onClick={() => setOpen(false)}>Signup</Link>
              </>
            )}

          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;