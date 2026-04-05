import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function TopBar() {
  const location = useLocation();
  const [context, setContext] = useState("Please select a user");

  useEffect(() => {
    const pathParts = location.pathname.split("/");
    if (pathParts.length === 3 && (pathParts[1] === "users" || pathParts[1] === "photos")) {
      const userId = pathParts[2];
      fetchModel(`http://localhost:3000/user/${userId}`)
        .then((user) => {
          if (pathParts[1] === "users") {
            setContext(`Details of ${user.first_name} ${user.last_name}`);
          } else if (pathParts[1] === "photos") {
            setContext(`Photos of ${user.first_name} ${user.last_name}`);
          }
        })
        .catch(() => setContext("User not found"));
    } else {
      setContext("Please select a user");
    }
  }, [location.pathname]);

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" color="inherit">
          Your Name
        </Typography>
        <Typography variant="h6" color="inherit">
          {context}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;