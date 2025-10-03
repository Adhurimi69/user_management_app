import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{ padding: "12px", backgroundColor: "#1976d2", display: "flex",justifyContent: "center",
        gap: "24px",
      }}
    >
      <Link to="/"
        style={{ color: "white", fontWeight: "bold", textDecoration: "none" }}>
        Users List
      </Link>
      <Link
        to="/users/1"
        style={{ color: "white", fontWeight: "bold", textDecoration: "none" }}
      >
        User Details
      </Link>
    </nav>
  );
}

export default Navbar;
