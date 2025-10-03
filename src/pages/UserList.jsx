import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  TextField, Typography, CircularProgress, Box, Select, MenuItem, Button
} from "@mui/material";

function UserList() {
  const [teDhenatUsers, setTeDhenatUsers] = useState([]); 
  const [kerkimiText, setKerkimiText] = useState(""); 
  const [loading, setLoading] = useState(true);
  const [errorMesazhi, setErrorMesazhi] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(""); 

  // new user form state
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setTeDhenatUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setErrorMesazhi("Nuk u gjetën users.");
        setLoading(false);
      });
  }, []);

  const uniqueCompanies = [...new Set(teDhenatUsers.map((u) => u.company.name))];

  let filterUserSearch = teDhenatUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(kerkimiText.toLowerCase()) ||
      u.email.toLowerCase().includes(kerkimiText.toLowerCase())
  );

  if (selectedCompany) {
    filterUserSearch = filterUserSearch.filter(
      (u) => u.company.name === selectedCompany
    );
  }

  const handleAddUser = (e) => {
    e.preventDefault();

    // validim bazik
    if (!newName.trim() || !newEmail.trim()) {
      setFormError("Name and Email are required.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newEmail)) {
      setFormError("Please enter a valid email.");
      return;
    }

    // if valid add new user
    const newUser = {
      id: Date.now(), 
      name: newName,
      email: newEmail,
      company: { name: "No Company" },
    };

    setTeDhenatUsers([newUser, ...teDhenatUsers]);
    setNewName("");
    setNewEmail("");
    setFormError("");
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (errorMesazhi) return <Typography color="error">{errorMesazhi}</Typography>;

  return (
    <Box sx={{ maxWidth: "900px", margin: "40px auto", padding: "20px" }}>
      <Typography
        variant="h4"
        paddingBottom="20px"
        align="center"
        color="primary"
      >
        Users List
      </Typography>

      
      <form onSubmit={handleAddUser} style={{ marginBottom: "20px" }}>
        <Box display="flex" gap={2} mb={1}>
          <TextField
            label="Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            fullWidth
          />
          <Button type="submit" variant="contained" color="primary">
            Add
          </Button>
        </Box>
        {formError && <Typography color="error">{formError}</Typography>}
      </form>

      
      <TextField
        label="Kerko me Name ose Email"
        variant="outlined"
        value={kerkimiText}
        onChange={(e) => setKerkimiText(e.target.value)}
        fullWidth
        sx={{ mb: 3 }}
      />

      
      <Select
        value={selectedCompany}
        onChange={(e) => setSelectedCompany(e.target.value)}
        displayEmpty
        fullWidth
        sx={{ mb: 3 }}
      >
        <MenuItem value="">Të gjitha kompanitë</MenuItem>
        {uniqueCompanies.map((comp, i) => (
          <MenuItem key={i} value={comp}>
            {comp}
          </MenuItem>
        ))}
      </Select>

      

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#1976d2" }}>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Name</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Email</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Company</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filterUserSearch.map((user) => (
              <TableRow
                key={user.id}
                sx={{ "&:hover": { backgroundColor: "#f0f0f0", cursor: "pointer" } }}
                component={Link}
                to={`/users/${user.id}`}
                style={{ textDecoration: "none" }}
              >
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.company?.name}</TableCell>
              </TableRow>
            ))}
            {filterUserSearch.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">
                  Asnjë user nuk u gjet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default UserList;
