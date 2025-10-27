import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="py-4 bg-black text-center text-secondary">
      <Container>
        <p className="mb-1">
          © {new Date().getFullYear()} [Your Brand]. All rights reserved.
        </p>
        <p className="small mb-0">
          Follow us on{" "}
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-decoration-none"
          >
            Instagram
          </a>
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
