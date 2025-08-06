import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './HeroSection.css'; // Create this for custom styles
import heroImage from '../assets/hero.jpg'; // Replace with your actual image

function HeroSection() {
  return (
    <section className="hero-section bg-light py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h1 className="display-5 fw-bold">
              Find Clothes<br />That Matches<br />Your Style
            </h1>
            <p className="lead my-4">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of style.
            </p>
            <Button variant="dark" size="lg" className="mb-4">Shop Now</Button>

            <Row className="text-center mt-3">
              <Col xs={4}>
                <h5 className="fw-bold">200+</h5>
                <p className="small">International Brands</p>
              </Col>
              <Col xs={4}>
                <h5 className="fw-bold">2,000+</h5>
                <p className="small">High-Quality Products</p>
              </Col>
              <Col xs={4}>
                <h5 className="fw-bold">30,000+</h5>
                <p className="small">Happy Customers</p>
              </Col>
            </Row>
          </Col>

          <Col md={6} className="text-center mt-4 mt-md-0">
            <img src={heroImage} alt="Hero" className="img-fluid hero-img" />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HeroSection;
