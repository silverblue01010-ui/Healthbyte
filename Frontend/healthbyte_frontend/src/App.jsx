import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardLayout from "./layouts/DashboardLayout";

// 🔐 Protected Route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route
          path="/"
          element={
            <div className="bg-gray-200 min-h-screen flex items-center justify-center">
              <Login />
            </div>
          }
        />

        <Route
          path="/signup"
          element={
            <div className="bg-gray-200 min-h-screen flex items-center justify-center">
              <Signup />
            </div>
          }
        />

        {/* Protected Dashboard (NESTED ROUTES) */}
        <Route
          path="/dashboard/*"
          element={
           
              <DashboardLayout />
           
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;