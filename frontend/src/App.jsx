/*
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HotelList from "./components/HotelList";
import HotelDetail from "./components/HotelDetail";
import Register from "./components/Register"; 
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel"; 
// 1. Import the Security Guard
import ProtectedRoute from "./components/ProtectedRoute"; 

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // 1. Read user from storage
    const storedUser = localStorage.getItem("user");
    // 2. Only update state if we found a user
    if (storedUser) {
        setUser(JSON.parse(storedUser));
    }
  }, []); // <--- THIS ARRAY [] PREVENTS THE INFINITE LOOP

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 pb-10">
        <nav className="bg-white shadow-sm p-4 mb-8">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 no-underline">🏨 StaySafe</Link>
            
            <div className="space-x-4 flex items-center">
              {user ? (
                <>
                  <span className="text-gray-600 font-bold mr-2">Hi, {user.name}</span>
                  {user.role_id === 1 && (
                    <Link to="/admin" className="text-purple-600 font-bold hover:underline">👑 Admin Panel</Link>
                  )}
                  <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 font-bold hover:text-blue-600">Login</Link>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700">Register</Link>
                </>
              )}
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HotelList />} />
          <Route path="/hotels/:id" element={<HotelDetail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

*/


// 👇 IMPORT useState HERE TO FIX THE RED LINE 👇
import React, { useEffect, useState } from "react"; 
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HotelList from "./components/HotelList";
import HotelDetail from "./components/HotelDetail";
import Register from "./components/Register"; 
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel";
// import ProtectedRoute from "./components/ProtectedRoute"; // Uncomment if you created this file

function App() {
  // 👇 Creates the setUser variable
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
        // 👇 Now this works because useState is imported above!
        setUser(JSON.parse(storedUser));
    }
  }, []);



const handleLogout = () => {
    // 1. Wipe the credentials
    localStorage.removeItem("user");
    // 2. Clear state
    setUser(null);
    // 3. Hard Redirect (This clears the browser history for this session)
    window.location.replace("/login");
  };

  
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 pb-10">
        <nav className="bg-white shadow-sm p-4 mb-8">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600 no-underline">🏨 StaySafe</Link>
            
            <div className="space-x-4 flex items-center">
              {user ? (
                <>
                  <span className="text-gray-600 font-bold mr-2">Hi, {user.name}</span>
                  {user.role_id === 1 && (
                    <Link to="/admin" className="text-purple-600 font-bold hover:underline">👑 Admin Panel</Link>
                  )}
                  <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-600 font-bold hover:text-blue-600">Login</Link>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700">Register</Link>
                </>
              )}
            </div>
          </div>
        </nav>
               

        <Routes>
          <Route path="/" element={<HotelList />} />
          <Route path="/hotels/:id" element={<HotelDetail />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;