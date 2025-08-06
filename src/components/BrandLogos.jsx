import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './BrandLogos.css';

function BrandLogos() {
  const brands = ['Versace', 'ZARA', 'GUCCI', 'PRADA', 'Calvin Klein'];

  return (
    <section className="brand-logos py-4">
      <Container>
        <Row className="justify-content-center text-center">
          {brands.map((brand, index) => (
            <Col xs={6} sm={4} md={2} className="my-2" key={index}>
              <span className="brand-name">{brand}</span>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default BrandLogos;
