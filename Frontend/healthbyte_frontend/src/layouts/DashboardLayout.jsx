import Sidebar from "../components/Sidebar";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/dashboard/Home";
import AddProduct from "../pages/dashboard/AddProduct";

import HomeNavbar from "../components/HomeNavbar";
import ViewProduct from "../pages/dashboard/ViewProduct";
import EditProduct from "../pages/dashboard/EditProduct";

export default function DashboardLayout() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">

      <HomeNavbar />
      <br /><br /><br /><br />

      <div className="flex flex-1 overflow-hidden gap-2">
        
        <Sidebar />

        <div className="flex-1 bg-gray-200 p-6 overflow-y-auto mt-3">
          
        <Routes>
  <Route index element={<Home />} />   {/* ✅ THIS FIXES "/" */}
  <Route path="add" element={<AddProduct />} />
  <Route path="view/:id" element={<ViewProduct />} /> 
  <Route path="edit" element={<EditProduct/>}/>
</Routes>
          
        </div>

      </div>
    </div>
  );
}