// src/App.tsx
import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import type { SectionProps } from "./types";

const sections: SectionProps[] = [
  {
    id: "home",
    title: "Bienvenido",
    description: "Descubre mi portfolio",
    buttons: [{ label: "Ver más", link: "#about" }]
  },
  {
    id: "about",
    title: "Sobre mí",
    description: "Soy desarrollador full stack con experiencia en tecnologías modernas",
    buttons: [{ label: "Proyectos", link: "#projects" }]
  },
  {
    id: "projects",
    title: "Proyectos",
    description: "Estos son mis trabajos más recientes",
    buttons: [{ label: "Contacto", link: "#contact" }]
  },
  {
    id: "contact",
    title: "Contacto",
    description: "¡Hablemos! Contáctame para colaborar en tu próximo proyecto"
  }
];

const App: React.FC = () => {
  return (
    <div className="app-container">
      <Navbar sections={sections} />
      {sections.map((section) => (
        <Section key={section.id} {...section} />
      ))}
    </div>
  );
};

export default App;