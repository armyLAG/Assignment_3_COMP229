
import React from 'react';

export default function Services() {
  return (
    <main className="services-page">

      <div className="services-header">
        <p className="section-label">WHAT I DO</p>
        <h1>Services</h1>
        <p>
          Here are some of the technical areas I can assist with based on
          the skills I have developed through my studies and projects.
        </p>
      </div>

      <section className="services-container">

        {/* Web Development */}
        <div className="service-card">
          <div className="service-icon">&lt;/&gt;</div>
          <h2>Web Development</h2>
          <p>
            Building responsive web pages and interfaces using HTML, CSS,
            JavaScript, and React.
          </p>
        </div>

        {/* Programming */}
        <div className="service-card">
          <div className="service-icon">{'{ }'}</div>
          <h2>Programming</h2>
          <p>
            Developing programs and solving programming problems using
            languages such as Python, Java, and C#.
          </p>
        </div>

        {/* Database Development */}
        <div className="service-card">
          <div className="service-icon">DB</div>
          <h2>Database Development</h2>
          <p>
            Designing relational databases and working with SQL to organize,
            store, and retrieve information.
          </p>
        </div>

      </section>

      <p className="section-label">
        New Update: Our services are continuously improving!
      </p>

    </main>
  );
}
