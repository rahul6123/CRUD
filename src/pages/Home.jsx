import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

function Home() {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false); // controls confirmation modal
  const [confirmId, setConfirmId] = useState(null); // stores id to delete

  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  async function deleteUser(id) {
    try {
      await axios.delete("http://localhost:3000/users/" + id);
      // Update list locally instead of reloading the page
      setData((prev) => prev.filter((u) => u.id !== id));
      toast.success("User deleted");
    } catch (error) {
      toast.error("Unable to delete");
    } finally {
      // Close modal
      setShowModal(false);
      setConfirmId(null);
    }
  }

  function openConfirm(id) {
    setConfirmId(id);
    setShowModal(true);
  }

  function closeConfirm() {
    setShowModal(false);
    setConfirmId(null);
  }

  return (
    <div className="d-flex  flex-column justify-content-center align-items-center bg-light  vh-100">
      <h1> List of Users </h1>
      <div className="w-75 rounded bg-white  border-3 shadow p-5m text-blue-500 ">
        <div className="d-flex justify-content-end">
          <Link to="/create" className="btn btn-success">
            Add +
          </Link>
        </div>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>ID</th>
              <th>username</th>
              <th>Email</th>
              <th>password</th>
              <th>phoneno</th>
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.id}</td>
                <td>{d.username}</td>
                <td>{d.email}</td>
                <td>{d.password}</td>
                <td>{d.phoneno}</td>
                <td className="space-x-2">
                  <Link to={`/read/${d.id}`} className="primary-Rbtn">
                    Read
                  </Link>
                  <Link to={`/update/${d.id}`} className="primary-btn">
                    Edit
                  </Link>
                  <button
                    onClick={() => openConfirm(d.id)}
                    className="secondary-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-50"
          style={{ zIndex: 1050 }}
        >
          <div className="bg-white rounded shadow p-4" style={{ width: "90%", maxWidth: 420 }}>
            <h5 className="mb-2">Confirm delete</h5>
            <p className="text-muted mb-3">Are you sure you want to delete this user?</p>
            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-secondary" onClick={closeConfirm}>
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => confirmId && deleteUser(confirmId)}
              >
                Yes, delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;