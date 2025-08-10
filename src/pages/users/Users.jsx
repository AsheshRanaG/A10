import React, { Fragment, useEffect, useState } from "react";
import { BASE_URL } from "../../App";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const USER_URL = `${BASE_URL}/users`;
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const deleteUser = async (id) => {
    // console.log(id)
    try {
      await axios.delete(`${USER_URL}/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (e) {
      console.log("Error deleting user:", e);
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(USER_URL);
        setUsers(response.data);
      } catch (e) {
        console.log("Error fetching users:", e);
      }
    };
    fetchUsers();
  }, []); //useEffect = hook (array, function)
  return (
    <div>
      <button onClick={() => navigate("/")}>Naviagte to post</button>
      {users.map((user) => {
        return (
          <Fragment key={user.id}>
            <p style={{ backgroundColor: "lightblue", padding: "10px" }}>
              {user.name}
            </p>
            <button
              style={{ backgroundColor: "red", cursor: "pointer" }}
              onClick={() => deleteUser(user.id)}
            >
              Delete {user.name}
            </button>
            <button onClick={() => navigate(`/users/${user.id}`)}>
              View details
            </button>
          </Fragment>
        );
      })}
    </div>
  );
};

export default Users;
