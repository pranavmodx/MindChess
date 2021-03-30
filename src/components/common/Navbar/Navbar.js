import React from "react";
import { Link } from "react-router-dom";

import "./Navbar.scss";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" className="text-link">
          <span className="brand-icon"></span>
          &nbsp;MindChess
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
