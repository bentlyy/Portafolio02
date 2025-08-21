// src/components/Section.tsx
import React from "react";
import "./Section.css";
import type { SectionProps } from "../types";

const Section: React.FC<SectionProps> = ({ id, title, description, buttons }) => {
  return (
    <section id={id} className="section">
      <div className="section-content">
        <h1>{title}</h1>
        <p>{description}</p>
        {buttons && (
          <div className="section-buttons">
            {buttons.map((button, index) => (
              <a key={index} href={button.link} className="section-button">
                {button.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Section;