import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Khan',
      rating: 5,
      message: 'Absolutely love the styles! The quality is top-notch and delivery was fast.',
    },
    {
      name: 'Ali Raza',
      rating: 4,
      message: 'Great customer service and very trendy clothes. Will shop again.',
    },
    {
      name: 'Fatima Noor',
      rating: 5,
      message: 'I was surprised by the fabric quality and the perfect fit!',
    },
  ];

  return (
    <section className="testimonials-section py-5">
      <Container>
        <h2 className="fw-bold text-center mb-5">What Our Customers Say</h2>
        <Row className="g-4 justify-content-center">
          {testimonials.map((t, index) => (
            <Col xs={12} sm={6} md={4} key={index}>
              <div className="testimonial-card p-4 h-100 shadow-sm">
                <h6 className="fw-semibold mb-2">{t.name}</h6>
                <div className="text-warning small mb-3">
                  {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
                </div>
                <p className="text-muted">{t.message}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Testimonials;
