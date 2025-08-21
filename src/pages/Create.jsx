import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Create = () => {
  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    phoneno: ""
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3000/users", values)
      .then((res) => {
        console.log(res);
        navigate('/')
      })
      .catch((err) => console.log(err));
  }

  return (
    <div className=" w-100 vh-100 d-flex  justify-content-center align-items-center bg-light ">
      <div className="w-50 border bg-white shadow-px px-5 pt-3 pb-5 rounded ">
        <h1>Add a users</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label>username:</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter username"
              onChange={e => setValues({ ...values, username: e.target.value })}
            />
          </div>
          <div className="mb-2">
            <label>Email :</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              onChange={e => setValues({ ...values, email: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label>password :</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password"
              onChange={e => setValues({ ...values, password: e.target.value })}
            />
          </div>

          <div className="mb-3">
            <label>phoneno:</label>
            <input
              type="tel"
              name="phoneno"
              className="form-control"
              placeholder="Enter phoneno"
              onChange={e => setValues({ ...values, phoneno: e.target.value })}
            />
          </div>

          <button className="primary-btn">Submit</button>
          <Link to="/" className="secondary-btn ms-3"> Back</Link>
        </form>
      </div>
    </div>
  );
};

export default Create;
