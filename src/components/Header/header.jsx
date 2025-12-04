import React from "react";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <div className="header_logo">MyLogo</div>

      <nav className="header_nav">
        <a className="header_link" href="#home">Home</a>
        <a className="header_link" href="#about">About</a>
        <a className="header_link" href="#contacts">Contacts</a>
      </nav>

      <button className="header_button">Sign in</button>
    </header>
  );
}

export default Header;
