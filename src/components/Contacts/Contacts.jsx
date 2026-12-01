import React, { useState } from "react";
import axios from "axios";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/enroll", formData);
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column flex-grow-1">
      <div className="container d-flex flex-column justify-content-center flex-grow-1 py-5">
        <h1 className="text-center mb-4">BOOK A LESSON</h1>
        <form onSubmit={handleSubmit}>
          <div className="row g-3 text-center">
            <div className="col-12 col-md-3">
              <input
                className="form-control"
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12 col-md-3">
              <input
                className="form-control"
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12 col-md-3">
              <input
                className="form-control"
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12 col-md-3">
              <input
                className="form-control"
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12">
              <button
                type="submit"
                className="btn btn-primary mt-3 px-4"
              >
                ENROLL
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contacts;