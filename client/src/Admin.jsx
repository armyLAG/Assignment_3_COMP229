
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "./AuthContext";
import API_BASE_URL from "./api";

export default function Admin() {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("projects");
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
  });

  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  const fields = {
    projects: ["title", "firstname", "lastname", "email", "completion", "description"],
    qualifications: ["title", "firstname", "lastname", "email", "completion", "description"],
    contacts: ["firstname", "lastname", "email"],
  };

  const loadItems = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/${activeTab}`, {
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load records");
      }

      setItems(data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      loadItems();
    }
  }, [activeTab, user]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      title: "",
      firstname: "",
      lastname: "",
      email: "",
      completion: "",
      description: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const url = editingId
      ? `${API_BASE_URL}/api/${activeTab}/${editingId}`
      : `${API_BASE_URL}/api/${activeTab}`;

    try {
      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers,
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Operation failed");
      }

      setMessage(editingId ? "Record updated!" : "Record created!");
      resetForm();
      loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id);

    setFormData({
      title: item.title || "",
      firstname: item.firstname || "",
      lastname: item.lastname || "",
      email: item.email || "",
      completion: item.completion
        ? item.completion.substring(0, 10)
        : "",
      description: item.description || "",
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) {
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/${activeTab}/${id}`,
        {
          method: "DELETE",
          headers,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Delete failed");
      }

      setMessage("Record deleted!");
      loadItems();
    } catch (error) {
      setMessage(error.message);
    }
  };

  if (!user || user.role !== "admin") {
    return <h2>Access Denied. Admins only.</h2>;
  }

  return (
    <main className="contact-page admin-dashboard">
      <div className="contact-header">
        <p className="section-label">ADMINISTRATION</p>
        <h1>Admin Dashboard</h1>
        <p>Manage your portfolio information.</p>
      </div>

      <section className="contact-container">
        <div className="nav-links">
          <button onClick={() => { setActiveTab("projects"); resetForm(); }}>
            Projects
          </button>

          <button onClick={() => { setActiveTab("qualifications"); resetForm(); }}>
            Education
          </button>

          <button onClick={() => { setActiveTab("contacts"); resetForm(); }}>
            Contacts
          </button>
        </div>

        <h2>
          {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
        </h2>

        {message && <p>{message}</p>}

        <form className="contact-form" onSubmit={handleSubmit}>
          {fields[activeTab].map((field) => (
            <div className="form-group" key={field}>
              <label htmlFor={field}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>

              {field === "description" ? (
                <textarea
                  id={field}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  rows="4"
                />
              ) : (
                <input
                  id={field}
                  name={field}
                  type={
                    field === "email"
                      ? "email"
                      : field === "completion"
                      ? "date"
                      : "text"
                  }
                  value={formData[field]}
                  onChange={handleChange}
                  required={["title", "firstname", "lastname", "email"].includes(field)}
                />
              )}
            </div>
          ))}

          <button type="submit" className="submit-button">
            {editingId ? "Update Record" : "Add Record"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>

        <h2>Existing Records</h2>

        {items.map((item) => (
          <div className="contact-item" key={item._id}>
            <h3>{item.title || `${item.firstname} ${item.lastname}`}</h3>
            <p>{item.email}</p>
            <p>{item.description}</p>

            <button onClick={() => handleEdit(item)}>
              Edit
            </button>

            <button onClick={() => handleDelete(item._id)}>
              Delete
            </button>
          </div>
        ))}

        {items.length === 0 && <p>No records found.</p>}
      </section>
    </main>
  );
}
