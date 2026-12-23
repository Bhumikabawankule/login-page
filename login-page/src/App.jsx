import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import ForgetPass from "./Pages/ForgetPass";
import ResetPass from "./Pages/ResetPass";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/Forget-password" element={<ForgetPass />} />
          <Route path="/ResetPass" element={<ResetPass />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;