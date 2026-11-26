import React, { useState } from 'react';


export default function Contact() {

  // Stores the information entered into the contact form
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    message: ''
  });

  // Updates form data whenever the user types
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handles the form submission

const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    const response = await fetch("http://localhost:3000/api/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
      firstname: formData.firstName,
      lastname: formData.lastName,
      phone: formData.phone,
      email: formData.email,
      message: formData.message,
}),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to send message");
    }

    alert("Message sent successfully!");

    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      message: "",
    });

  } catch (error) {
    alert(error.message);
  }
};


  return (
    <main className="contact-page">

      <div className="contact-header">
        <p className="section-label">GET IN TOUCH</p>
        <h1>Contact Me</h1>
        <p>
          Feel free to contact me using the information below or send me
          a message using the form.
        </p>
      </div>

      <section className="contact-container">

        {/* Contact Information */}
        <div className="contact-info">
          <h2>Contact Information</h2>

          <div className="contact-item">
            <h3>Name</h3>
            <p>Armand Lagman</p>
          </div>

          <div className="contact-item">
            <h3>Email</h3>
            <p>alagman4@my.centennialcollege.ca</p>
          </div>

          <div className="contact-item">
            <h3>Location</h3>
            <p>Toronto, Ontario</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">

            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label htmlFor="phone">Contact Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-button">
            Send Message
          </button>

        </form>

      </section>

    </main>
  );
}