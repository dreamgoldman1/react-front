import React from "react";
import { Container } from "react-bootstrap";

const AboutSection = () => {
  return (
    <section className="py-5 bg-light text-center">
      <Container>
        <h2 className="display-5 fw-bold mb-4">What Is [Your Brand]?</h2>
        <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "700px" }}>
          [Your Brand] is not just a place — it’s an experience. 
          A space where technology, movement, and entertainment come together 
          to create an immersive world for all ages. 
          From interactive challenges to sensory adventures, 
          you’ll live something you’ve never seen before.
        </p>
      </Container>
    </section>
  );
};

export default AboutSection;
