
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../src/AuthContext";
import "../src/App.css";

export default function Layout() {
  const { user, signout } = useContext(AuthContext);

  const handleSignout = async () => {
    await signout();
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        AL
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/project">Projects</Link>
        <Link to="/education">Education</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>

        {user ? (
          <>
            {user.role === "admin" && <Link to="/admin">Admin</Link>}
            <span>{user.name}</span>
            <button onClick={handleSignout}>Sign Out</button>
          </>
        ) : (
          <>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </nav>
    </header>
  );
}
