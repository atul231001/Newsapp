import React from "react";
import logo from "./news.jpg";
import { Link } from "react-router-dom";

const Navbar = (props) => {
  // Function to close navbar after click
  const closeNavbar = () => {
    const navbar = document.getElementById("navbarSupportedContent");
    if (navbar && navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };

  return (
    <div>
      <nav
        className={`navbar navbar-expand-lg border border-${props.state} navbar-dark bg-dark`}
        style={{ position: "fixed", zIndex: "1000", width: "100%" }}
      >
        <Link to="/" onClick={closeNavbar}>
          <img
            src={logo}
            style={{ height: "50px", width: "100px" }}
            alt="News logo"
            className="navbar-brand"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav mr-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={closeNavbar}>
                <b>Home</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/general" onClick={closeNavbar}>
                <b>General</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/sports" onClick={closeNavbar}>
                <b>Sports</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/technology" onClick={closeNavbar}>
                <b>Technology</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/business" onClick={closeNavbar}>
                <b>Business</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/entertainment"
                onClick={closeNavbar}
              >
                <b>Entertainment</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/health" onClick={closeNavbar}>
                <b>Health</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/science" onClick={closeNavbar}>
                <b>Science</b>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about" onClick={closeNavbar}>
                <b>About</b>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
