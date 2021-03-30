import React from "react";

import "./Footer.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <h3 className="footer-text">
        Developed by
        <a href="https://pranav.dev" target="_blank" rel="noopener noreferrer">
          <span>&nbsp;@pranavmodx</span>
        </a>
      </h3>
      <h6 className="attr">
        Icons and illustrations from{" "}
        <a href="https://www.freepik.com" style={{ fontWeight: 300 }}>
          Freepik
        </a>
        ,&nbsp;
        <a href="https://www.flaticon.com" style={{ fontWeight: 300 }}>
          Flaticon
        </a>
      </h6>
    </footer>
  );
};

export default Footer;
