import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function Update() {
  // const [data, setData] = useState([])
  const { id } = useParams();

  const [values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    phoneno: ""
  });

  const navigate =useNavigate();


  useEffect(() => {
    axios.get("http://localhost:3000/users/" + id)
      .then((res) => {
        setValues(res.data);
      })
      .catch((err) => console.log(err));

  }, [])

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put("http://localhost:3000/users/"+id, values)
      .then((res) => {
        console.log(res);
        navigate('/')
      })
      .catch((err) => console.log(err));
  }

  return (

    <div className=" w-100 vh-100 d-flex  justify-content-center align-items-center bg-light ">
      <div className="w-50 border bg-white shadow-px px-5 pt-3 pb-5 rounded ">
        <h1>Update a users</h1>
        <form onSubmit={handleUpdate}>
          <div className="mb-2">
            <label>username:</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter username"
              value={values.username}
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
              value={values.email}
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
              value={values.password}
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
              value={values.phoneno}
              onChange={e => setValues({ ...values, phoneno: e.target.value })}
            />
          </div>

          <button className="primary-btn">update</button>
          <Link to="/" className="secondary-btn ms-3 "> Back</Link>
        </form>
      </div>
    </div>

  )
}

export default Update
