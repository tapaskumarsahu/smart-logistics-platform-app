import React from "react";
import Login from "./features/auth/Login";
import AdminDashboard from "./features/dashboard/AdminDashboard";

function App() {
  return (
    <div>
      <h1>Smart Logistics Platform</h1>
      <Login />
      <AdminDashboard />
      {/* You can route or conditionally render other components as needed */}
    </div>
  );
}

export default App;
