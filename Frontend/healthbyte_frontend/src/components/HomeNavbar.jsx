import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function HomeNavbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="fixed top-0 mb-1 left-0 w-full z-50 bg-green-600 px-6 py-3 flex justify-between items-center shadow-md">

      {/* Logo */}
      <div onClick={()=>{ navigate('/dashboard')}} className="bg-white px-5 py-2 rounded-xl shadow cursor-pointer">
        <h1 className="text-lg font-bold text-green-700">
          Health<span className="text-blue-600">Byte</span>
        </h1>
        <p className="text-xs text-gray-500">
          Smart Nutrition & Health AI
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* User Info */}
        <div className="flex items-center gap-3 bg-white/15 border border-white/30 text-white px-4 py-2 rounded-lg">

          {/* Avatar */}
          <div className="w-8 h-8 flex items-center justify-center bg-white text-green-600 rounded-full font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : "G"}
          </div>

          {/* Name + Role */}
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">
              {user ? user.username || user.email : "Guest User"}
            </span>

            {user?.role && (
              <span className="text-xs bg-green-800 px-2 py-0.5 rounded w-fit">
                {user.role}
              </span>
            )}
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center justify-center bg-white/15 hover:bg-red-500 border border-white/30 hover:border-red-500 text-white p-2 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 7l-1.4 1.4L18.2 11H8v2h10.2l-2.6 2.6L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
          </svg>
        </button>

      </div>
    </div>
  );
}