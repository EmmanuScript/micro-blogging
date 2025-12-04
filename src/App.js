import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import { useAuth } from "./hooks/useAuth";
import { storageService } from "./utils/storageService";
import "./styles/index.css";

function App() {
  const { currentUser, register, login, logout } = useAuth();

  // Initialize demo data on first load
  useEffect(() => {
    storageService.initializeDemoData();
  }, []);

  return (
    <Router>
      <div className="app">
        <Navbar currentUser={currentUser} onLogout={logout} />
        <Routes>
          <Route path="/" element={<Home currentUser={currentUser} />} />
          <Route
            path="/login"
            element={
              currentUser ? <Navigate to="/" /> : <Login onLogin={login} />
            }
          />
          <Route
            path="/signup"
            element={
              currentUser ? (
                <Navigate to="/" />
              ) : (
                <SignUp onRegister={register} />
              )
            }
          />
          <Route
            path="/dashboard"
            element={
              currentUser ? (
                <Dashboard currentUser={currentUser} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
