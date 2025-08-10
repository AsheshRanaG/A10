import axios from "axios";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { BASE_URL } from "../../App";

const UserDetails = () => {
  const { id } = useParams();
  const UserURL = `${BASE_URL}/user/${id}`;
  useEffect(() => {
    const getUserDetail = async () => {
      await axios.post(UserURL);
    };
    getUserDetail();
  }, []);
  return <div>user details</div>;
};
export default UserDetails;
