import React from "react";
import { Container, Button } from "react-bootstrap";

const HeroSection = () => {
  return (
    <section className="position-relative vh-100 text-white text-center d-flex align-items-center justify-content-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
      >
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>

      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

      <Container className="position-relative z-2">
        <h1 className="display-3 fw-bold mb-3">A New Experience Is Coming</h1>
        <p className="lead mb-4">
          Get ready for the most immersive play adventure in town.
        </p>
        <Button
          href="#newsletter"
          variant="danger"
          size="lg"
          className="fw-semibold px-5 py-3"
        >
          Join the Waitlist
        </Button>
      </Container>
    </section>
  );
};

export default HeroSection;
