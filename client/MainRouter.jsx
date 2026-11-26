
import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./components/Home";
import About from "./src/about";
import Contact from "./src/contact";
import Education from "./src/education";
import Project from "./src/project";
import Layout from "./components/Layout";
import Services from "./src/services";
import Signin from "./src/signin";
import Signup from "./src/signup";
import Admin from "./src/Admin";

const MainRouter = () => {
  return (
    <div>
      <Layout />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/education" element={<Education />} />
        <Route path="/project" element={<Project />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
};

export default MainRouter;
