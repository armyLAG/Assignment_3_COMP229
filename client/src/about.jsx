import React from 'react';

export default function About() {
  return (
    <main className="about-page">

      <section className="about-container">

        {/* Profile image */}
        <div className="about-image">
          <img
            src="/images/profile.jpg"
            alt="Armand Lagman"
          />
        </div>

        {/* About Me information */}
        <div className="about-content">
          <p className="section-label">ABOUT ME</p>

          <h1>Armand Lagman</h1>

          <h2>AI Software Engineering Student</h2>

          <p>
            I am an Artificial Intelligence - Software Engineering Technology
            student at Centennial College. Through my studies, I have gained
            experience with programming, databases, web development, and
            software engineering concepts.
          </p>

          <p>
            I enjoy learning new technologies, solving problems, and continuing
            to develop my technical skills through academic and personal
            projects. I am currently working toward gaining professional
            experience in the technology industry.
          </p>

          {/* Resume download */}
          <a
            href="/Armand-Lagman-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            View My Resume
          </a>
        </div>

      </section>

    </main>
  );
}