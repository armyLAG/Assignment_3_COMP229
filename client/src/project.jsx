
import React, { useEffect, useState } from "react";

export default function Project() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3000/api/projects",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load projects");
        }

        setProjects(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchProjects();
  }, []);

  return (
    <main className="projects-page">
      <div className="projects-header">
        <p className="section-label">MY WORK</p>
        <h1>Projects</h1>
        <p>
          Here are some projects I have completed throughout my studies
          in Artificial Intelligence - Software Engineering Technology.
        </p>
      </div>

      <section className="projects-container">
        {error && <p>{error}</p>}

        {projects.map((item) => (
          <div className="project-card" key={item._id}>
            <div className="project-info">
              <h2>{item.title}</h2>
              <p>
                {item.firstname} {item.lastname}
              </p>

              {item.completion && (
                <p>
                  Completed:{" "}
                  {new Date(item.completion).toLocaleDateString()}
                </p>
              )}

              <p>{item.description}</p>
            </div>
          </div>
        ))}

        {!error && projects.length === 0 && (
          <p>No projects found.</p>
        )}
      </section>
    </main>
  );
}
