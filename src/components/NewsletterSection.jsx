import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email registrado:", email);
    alert("Thanks for joining! We'll keep you posted.");
    setEmail("");
  };

  return (
    <section id="newsletter" className="py-5 bg-dark text-white text-center">
      <Container style={{ maxWidth: "600px" }}>
        <h2 className="display-6 fw-bold mb-3">Join the Inner Circle</h2>
        <p className="fs-5 mb-4">
          Be the first to know when we open and get exclusive launch invites.
        </p>

        <Form onSubmit={handleSubmit} className="d-flex flex-column flex-sm-row gap-3">
          <Form.Control
            type="email"
            placeholder="Your email address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="py-3"
          />
          <Button type="submit" variant="danger" className="px-4 fw-semibold">
            Notify Me
          </Button>
        </Form>
      </Container>
    </section>
  );
};

export default NewsletterSection;
