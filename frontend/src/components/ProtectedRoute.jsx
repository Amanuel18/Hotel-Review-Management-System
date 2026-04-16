import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    // This runs instantly every time the page is shown (even via Back button)
    const checkAuth = () => {
      const userString = localStorage.getItem("user");
      const user = userString ? JSON.parse(userString) : null;

      if (!user) {
        setIsAuthorized(false); // Not logged in
        return;
      }

      if (adminOnly && user.role_id !== 1) {
        setIsAuthorized(false); // Logged in, but not an admin
        return;
      }

      setIsAuthorized(true); // Passed all checks!
    };

    checkAuth();
    
    // Listen for storage changes in case they log out in another tab
    window.addEventListener("storage", checkAuth);
    return () => window.removeEventListener("storage", checkAuth);
  }, [adminOnly]);

  // While checking, show nothing (prevents flashing the secure page)
  if (isAuthorized === null) return null; 

  // If they failed the check, kick them to login
  if (isAuthorized === false) {
    return <Navigate to="/login" replace />;
  }

  // If they passed, show the page!
  return children;
};

export default ProtectedRoute;