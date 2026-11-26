import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="home">

      {/* Introduction section */}
      <section className="hero">
        <p className="intro-text">Hello, I'm</p>

        <h1>Armand Lagman</h1>

        <h2>AI Software Engineering Student</h2>

        <p className="hero-description">
          Welcome to my personal portfolio. I am an Artificial Intelligence -
          Software Engineering Technology student at Centennial College with an
          interest in technology, software development, and problem-solving.
        </p>

        {/* Mission statement */}
        <p className="mission">
          My goal is to continue developing my technical skills while creating
          practical solutions and gaining experience in the technology industry.
        </p>

        <div className="home-buttons">
          <Link to="/about" className="primary-button">
            About Me
          </Link>

          <Link to="/project" className="secondary-button">
            View My Projects
          </Link>
        </div>
      </section>

    </main>
  );
}