import React from 'react';
import PropTypes from 'prop-types';
// import { a } from 'react-router-dom';

export default function Header(props) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        <a className="navbar-brand fw-bold" href="/">
          🚀 {props.title}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <a
                className="nav-a"
                href="/"
              >
                Home
              </a>
            </li>

            <li className="nav-item">
              <a
                className="nav-a"
                href="/about"
              >
                About
              </a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

Header.defaultProps = {
  title: "Task Manager"
};

Header.propTypes = {
  title: PropTypes.string
};