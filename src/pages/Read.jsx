import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';

function Read() {
  const [data, setData] = useState([])
  const { id } = useParams();
  useEffect(() => {
    axios.get("http://localhost:3000/users/" + id)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));

  }, [])

  return (
    <div className=" w-100 vh-100 d-flex  justify-content-center align-items-center bg-light ">
      <div className="w-50 border bg-white shadow-px px-5 pt-3 pb-5 rounded ">
        <h3>Details of Users</h3>

        <div className='mb-2'>
          <strong>username: {data.username}</strong>
        </div>

        <div className='mb-2'>
          <strong>Email: {data.email}</strong>
        </div>

        <div className='mb-3'>
          <strong>password: {data.password}</strong>
        </div>

        <div className='mb-2'>
          <strong>phone: {data.phone}</strong>
        </div>

        <Link to={`/update/${id}`} className="primary-Rbtn">Edit</Link>
        <Link to="/" className="secondary-btn ms-3 "> Back</Link>
        

      </div>
    </div>
  )
}

export default Read;
