import { Routes, Route } from "react-router-dom";

import Header from "../../componates/Header/Header";
import Footer from "../../componates/Footer/Footer";


import HomePage from "../../pages/HomePage/HomePage";
import ProjectsPage from "../../pages/ProjectsPage/ProjectsPage";
import ProjectDetailsPage from "../../pages/ProjectDetailPage/ProjectDetailsPage";
import AboutPage from "../../pages/AboutPage/AboutPage";
import ContactPage from "../../pages/ContactPage/ContactPage";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;