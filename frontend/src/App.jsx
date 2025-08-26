import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./component/Home";
import Login from "./component/Login";
import Profile from "./component/Profile";
import { Toaster } from "react-hot-toast";
import Middle from "./component/Middle";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Toaster />
        <Routes>
          <Route path="/" element={<Home />}>
            <Route index element={<Middle />}></Route>
            <Route path="profile/:id" element={<Profile />}></Route>
          </Route>
          <Route path="/login" element={<Login />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
