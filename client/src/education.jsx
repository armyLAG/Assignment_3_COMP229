
import React, { useEffect, useState } from "react";

export default function Education() {
  const [qualifications, setQualifications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchQualifications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:3000/api/qualifications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load education");
        }

        setQualifications(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchQualifications();
  }, []);

  return (
    <main className="education-page">
      <div className="education-header">
        <p className="section-label">MY EDUCATION</p>
        <h1>Education & Qualifications</h1>
        <p>
          My educational background and qualifications as I continue
          developing my skills in technology and software development.
        </p>
      </div>

      <section className="education-container">
        {error && <p>{error}</p>}

        {qualifications.map((item) => (
          <div className="education-card" key={item._id}>
            <div className="education-year">
              {item.completion
                ? new Date(item.completion).getFullYear()
                : "In Progress"}
            </div>

            <div className="education-info">
              <h2>{item.title}</h2>
              <h3>
                {item.firstname} {item.lastname}
              </h3>
              {item.completion && (
                <p>
                  Completed: {new Date(item.completion).toLocaleDateString()}
                </p>
              )}
              <p>{item.description}</p>
            </div>
          </div>
        ))}

        {!error && qualifications.length === 0 && (
          <p>No education records found.</p>
        )}
      </section>
    </main>
  );
}
