import React from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import './NewsletterSubscribe.css';

function NewsletterSubscribe() {
  return (
    <section className="newsletter-section py-5 bg-white">
      <Container className="text-center">
        <h2 className="fw-bold mb-3">Subscribe to Our Newsletter</h2>
        <p className="text-muted mb-4">
          Get the latest updates, offers and fashion news delivered right to your inbox.
        </p>

        <Form className="newsletter-form d-flex flex-column flex-md-row justify-content-center align-items-center gap-2">
          <Form.Control
            type="email"
            placeholder="Enter your email"
            className="newsletter-input"
          />
          <Button variant="dark" size="lg">Subscribe</Button>
        </Form>
      </Container>
    </section>
  );
}

export default NewsletterSubscribe;
