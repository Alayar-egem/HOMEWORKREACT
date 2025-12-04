import React from "react";
import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_links">
        <a className="footer_link" href="#privacy">Privacy Policy</a>
        <a className="footer_link" href="#terms">Terms of Service</a>
        <a className="footer_link" href="#support">Support</a>
      </div>

      <div className="footer_socials">
        <a className="footer_social" href="https://facebook.com">Facebook</a>
        <a className="footer_social" href="https://instagram.com">Instagram</a>
        <a className="footer_social" href="https://twitter.com">Twitter</a>
      </div>
    </footer>
  );
}

export default Footer;
