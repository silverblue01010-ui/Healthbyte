import { Navigate } from "react-router-dom";

const UserProtectedRoute = ({ children }) => {

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token || !user) {
    return <Navigate to="/" />;
  }

  // 🔥 Role check
  if (user.role !== "user") {
    return <Navigate to="/" />;
  }

  return children;
};

export default UserProtectedRoute;