import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/navbar";
import { Box, Typography, CircularProgress } from "@mui/material";
import axios from "axios";

function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setErrorMsg("Nuk u gjet përdoruesi.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (errorMsg) return <Typography color="error">{errorMsg}</Typography>;

  return (
    <>


      <Box sx={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
        <Typography variant="h4" color="primary" gutterBottom>
          User Details
        </Typography>

        {user && (
          <>
            <Typography><strong>Name:</strong> {user.name}</Typography>
            <Typography><strong>Email:</strong> {user.email}</Typography>
            <Typography><strong>Phone:</strong> {user.phone}</Typography>
            <Typography><strong>Website:</strong> {user.website}</Typography>
            <Typography>
              <strong>Address:</strong> {user.address.street}, {user.address.suite},{" "}
              {user.address.city}, {user.address.zipcode}
            </Typography>
            <Typography>
              <strong>Company:</strong> {user.company.name}
            </Typography>
          </>
        )}
      </Box>
    </>
  );
}

export default UserDetail;
