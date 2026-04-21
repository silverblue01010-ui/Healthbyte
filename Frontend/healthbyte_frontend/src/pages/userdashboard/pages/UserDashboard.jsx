import React, { useState, useEffect } from "react";
import SubNavbar from "../components/SubNavbar";
import Navbar from "../components/Navbar";
import MainContent from "../underline/MainContent";

const UserDashboard = () => {
  const [user, setUser] = useState("krishna");   // ✅ FIXED
  const [orders, setOrders] = useState([]);
  const [productsMap, setProductsMap] = useState({});
  const [activeTab, setActiveTab] = useState("inventory"); // ✅ FIXED
  





  
  useEffect(() => {
    const storeduser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (storeduser) {
      const parsedUser = JSON.parse(storeduser);  
      setUser(parsedUser); // ✅ FIXED

      const fetchOrders = async () => {
        try {
          const res = await fetch("http://localhost:5000/api/orders/my", {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          const data = await res.json();
          console.log("TOKEN:", token);
          console.log("API RESPONSE:", data);  // 👈 ADD THIS
          setOrders(data);

        } catch (err) {
          console.error(err);
        }
      };

      fetchOrders();
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  // ✅ Prevent crash before user loads
  if (!user) {
    return <div className="p-5">Loading...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar user={user} onLogout={handleLogout} />

      <SubNavbar activeTab={activeTab} onTabChange={setActiveTab} />

      <MainContent
        activeTab={activeTab}
        orders={orders}
        productsMap={productsMap}
      />
    </div>
  );
};

export default UserDashboard;