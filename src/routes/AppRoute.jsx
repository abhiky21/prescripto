import { useState } from "react";
import "../App.css";
import Home from "../Component/pages/Home";
import AllDoctors from "../Component/pages/AllDoctors";
import Navbar from "../Component/pages/Navbar";
import Contact from "../Component/pages/Contact";
import About from "../Component/About/About";
import PrivacyPolicy from "../Component/pages/PrivacyPolicy";
import Aboutus from "../Component/About/Aboutus";
import Appointment_Booking from "../Component/pages/Appointment_Booking";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from "../Component/Register/Signup";
import Login from "../Component/Register/Login";
import ScrollToTop from "../Component/Assets/ScrolltoTop";
import Profile from "../Component/pages/Profile";
import Appointment_show from "../Component/pages/Appointment_Show";
import zustand from "../Component/Store/zustand";

export default function AppRoute() {
  // const { setLoading} = zustand();
  // setLoading(false);
  return (
    <div className="mx-4 sm:mx-[10%]">
      <Router>
          <ScrollToTop/>
            <Navbar />
              <Routes>
                <Route exact path="/" element={<Home />} />
                <Route exact path="/contact" element={<Contact />} />
                <Route exact path="/aboutus" element={<Aboutus />} />
                <Route exact path="/doctors" element={<AllDoctors />} />
                <Route exact path="/doctors/:sp" element={<AllDoctors />} />
                <Route exact path="/signup" element={<SignUp />} />
                <Route exact path="/login" element={<Login />} />
                <Route exact path="/appointment/:_id/" element={<Appointment_Booking />} />
                <Route exact path="/privacy" element={<PrivacyPolicy />} />
                <Route exact path="/profile" element={<Profile />} />
                <Route exact path="/appointment-page" element={<Appointment_show />} />
              </Routes>
            <About />
    </Router>
      </div>
  )
}
