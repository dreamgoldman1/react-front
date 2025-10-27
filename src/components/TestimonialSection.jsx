import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const testimonials = [
  {
    quote: "An experience like no other. Interactive, exciting and totally unique!",
    name: "Jessica R.",
  },
  {
    quote: "The future of entertainment — can’t wait for the opening!",
    name: "Carlos M.",
  },
  {
    quote: "I’ve never seen something this immersive. Simply mind-blowing!",
    name: "Andrea L.",
  },
];

const TestimonialSection = () => {
  return (
    <section className="py-5 bg-light text-center">
      <Container>
        <h2 className="display-6 fw-bold mb-5">What People Are Saying</h2>
        <Row className="g-4">
          {testimonials.map((t, i) => (
            <Col md={4} key={i}>
              <Card className="h-100 shadow-sm border-0">
                <Card.Body>
                  <p className="fs-5 fst-italic mb-3">“{t.quote}”</p>
                  <Card.Text className="fw-semibold text-secondary">
                    — {t.name}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TestimonialSection;
