import React, { useState } from "react";

const Navbar = ({ user, onLogout }) => {
  const [billCode, setBillCode] = useState("");

  const handleGet = () => {
    if (billCode.trim()) alert(`Fetching bill: ${billCode}`);
  };

  return (
    <header className="flex items-center justify-between bg-linear-to-r from-green-800 via-green-600 to-green-400 px-6 h-16 shadow-lg sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 bg-white/10 border border-white/25 rounded-xl px-4 py-2 backdrop-blur-sm">
        <span className="text-3xl leading-none">🍎</span>
        <div className="flex flex-col leading-tight">
          <span className="text-white font-extrabold text-lg tracking-wide">HealthByte</span>
          <span className="text-white/75 text-[10px] font-normal whitespace-nowrap">
            — Smart Nutrition &amp; Health AI —
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Bill Code */}
        <div className="flex items-center bg-white rounded-lg overflow-hidden shadow border border-white/40">
          <input
            type="text"
            placeholder="Bill code"
            value={billCode}
            onChange={(e) => setBillCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGet()}
            className="px-3 py-2 text-sm text-gray-700 placeholder-gray-400 outline-none w-32 bg-transparent"
          />
          <button
            onClick={handleGet}
            className="bg-green-700 hover:bg-green-800 text-white text-sm font-bold px-4 py-2 transition-colors"
          >
            Get
          </button>
        </div>

        {/* Username */}
        <button className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
          <span>{user?.username || "Guest User"}</span>
        </button>

        {/* Logout */}
        <button
          onClick={onLogout}
          title="Logout"
          className="flex items-center justify-center bg-white/15 hover:bg-red-500 border border-white/30 hover:border-red-500 text-white p-2 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 7l-1.4 1.4L18.2 11H8v2h10.2l-2.6 2.6L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Navbar;