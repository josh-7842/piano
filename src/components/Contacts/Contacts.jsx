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

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/enroll", formData);
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  };

  return (
    <div className="d-flex flex-column flex-grow-1">
      <div className="container d-flex flex-column justify-content-center flex-grow-1 py-5">
        <h1 className="text-center mb-4">BOOK A LESSON</h1>
        <div className="row g-3 text-center">
          <div className="col-md-3">
            <input
              className="form-control"
              type="text"
              name="name"
              placeholder="Name"
              onChange={handleChange}
            />
          </div>
          <div className="col-3">
            <input
              className="form-control"
              type="text"
              name="age"
              placeholder="Age"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              type="number"
              name="phone"
              placeholder="Phone"
              onChange={handleChange}
            />
          </div>
          <div className="col-12">
            <button
              className="btn btn-primary mt-3"
              onClick={handleSubmit}
            >
              ENROLL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
