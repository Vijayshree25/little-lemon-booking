import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.date || !formData.time || !formData.guests) {
      setMessage("⚠️ Please fill all fields before submitting!");
    } else {
      setMessage("✅ Booking confirmed! Thank you for reserving with Little Lemon 🍋");
    }
  };

  return (
    <div className="container">
      <h1>🍋 Little Lemon Restaurant</h1>
      <h2>Book Your Table</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </label>
        <label>
          Email:
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </label>
        <label>
          Date:
          <input type="date" name="date" value={formData.date} onChange={handleChange} />
        </label>
        <label>
          Time:
          <input type="time" name="time" value={formData.time} onChange={handleChange} />
        </label>
        <label>
          Number of Guests:
          <input type="number" name="guests" min="1" max="10" value={formData.guests} onChange={handleChange} />
        </label>
        <button type="submit">Book Table</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;
