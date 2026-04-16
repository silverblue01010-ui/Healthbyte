import { Navigate } from "react-router-dom";

const AdminProtectedRoutes = ({ children }) => {

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token || !user) {
    return <Navigate to="/" />;
  }

  // ✅ Allow only admin
  if (user.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children; // ✅ render dashboard
};

export default AdminProtectedRoutes;