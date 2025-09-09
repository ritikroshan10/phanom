import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import Supports from "./pages/Supports";
import PaymentSettings from "./pages/PaymentSettings";
import Spending from "./pages/Spending";
import Message from "./pages/Message";

const Orders = () => <h2>Orders Page</h2>;

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-layout">
          <Sidebar />
          <div className="content-area">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/edit-profile" element={<EditProfile />} />
              <Route path="/message" element={<Message />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/spending" element={<Spending />} />
              <Route path="/payment-settings" element={<PaymentSettings />} />
              <Route path="/supports" element={<Supports />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
