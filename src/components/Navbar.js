import React from "react";

export default function Navbar({ title, mode, toggleMode }) {
  return (
    <nav className={`navbar navbar-expand-lg navbar-${mode} bg-${mode}`}>
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          {title}
        </a>
        <div className={`form-check form-switch text-${mode === "light" ? "dark" : "light"}`}>
          <input
            className="form-check-input"
            onChange={toggleMode}
            type="checkbox"
            id="darkModeSwitch"
          />
          <label className="form-check-label" htmlFor="darkModeSwitch">
            Enable DarkMode
          </label>
        </div>
      </div>
    </nav>
  );
}
