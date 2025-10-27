import React from "react";
import { Container } from "react-bootstrap";

const ExperienceSection = () => {
  return (
    <section className="py-5 bg-white text-center">
      <Container>
        <h2 className="display-6 fw-bold mb-4">Get a Sneak Peek</h2>
        <p className="fs-5 text-muted mb-4">
          Take a look at what’s coming — our immersive, tech-powered experience that redefines fun.
        </p>

        <div className="ratio ratio-16x9 mx-auto" style={{ maxWidth: "800px" }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            className="rounded shadow-lg w-100"
          >
            <source src="/videos/experience-teaser.mp4" type="video/mp4" />
          </video>
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
