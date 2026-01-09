import React from "react";
import { Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Header from "./components/layout/header/Header";
import Footer from "./components/layout/footer/Footer";

import Hero from "./components/home/hero/Hero";
import CoreValues from "./components/home/corevalues/CoreValues";
import CertificationBenefits from "./components/home/CertificationBenefits/CertificationBenefits";
import CareerRoadmap from "./components/home/CareerRoadmap/CareerRoadmap";
import Features from "./components/home/features/Features";
import Assistance from "./components/home/assistance/Assistance";
import FAQ from "./components/home/FAQ/Faq";

import Signup from "./components/auth/signup/Signup";
import Login from "./components/auth/login/Login";
import Dashboard from "./components/dashboard/Dashboard";

function App() {
  return (
    <Routes>

      {/* HOME */}
      <Route
        path="/"
        element={
          <>
            <Header />
            <Hero />
            <CoreValues />
            <CertificationBenefits />
            <CareerRoadmap />
            <Features />
            <Assistance />
            <FAQ />
            <Footer />
          </>
        }
      />

      {/* AUTH */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          <>
            <Header />
            <Dashboard />
            <Footer />
          </>
        }
      />

    </Routes>
  );
}

export default App;
