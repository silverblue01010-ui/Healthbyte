import React, { useState } from "react";
import SubNavbar from "../components/SubNavbar";
import Navbar from "../components/Navbar";
import MainContent from "../underline/MainContent";
import { useEffect } from "react";
// import Navbar from "../../components/Navbar";
// import SubNavbar from "../../components/SubNavbar";
// import MainContent from "../../components/MainContent";

const UserDashboard = () => {
 const [activeTab, setActiveTab] = useState("inventory");
 const [user, setuser] = useState(null)

useEffect(()=>{
  const storeduser=localStorage.getItem("user")
  if(storeduser){
    setuser(JSON.parse(storeduser))
  }
},[])

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/"; // redirect to login
};




  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Top navigation bar */}
      {/* <Navbar username="John Doe" onLogout={() => alert("Logging out…")} /> */}
<Navbar user={user} onLogout={handleLogout}/>
      {/* Sub-navigation tabs */}
      <SubNavbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main content area */}
      <MainContent activeTab={activeTab} />
    </div>
  );
};

export default UserDashboard;