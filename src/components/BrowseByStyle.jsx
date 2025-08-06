import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './BrowseByStyle.css';

import casual from '../assets/casual.jpg';
import formal from '../assets/formal.jpg';
import party from '../assets/party.jpg';
import gym from '../assets/gym.jpg';

function BrowseByStyle() {
  const styles = [
    { name: 'Casual', image: casual },
    { name: 'Formal', image: formal },
    { name: 'Party', image: party },
    { name: 'Gym', image: gym },
  ];

  return (
    <section className="browse-style-section py-5 bg-white">
      <Container>
        <h2 className="fw-bold text-center mb-5">Browse by Dress Style</h2>
        <Row className="g-4">
          {styles.map((style, index) => (
            <Col xs={12} sm={6} md={3} key={index}>
              <div className="style-card text-center p-3 shadow-sm h-100">
                <img src={style.image} alt={style.name} className="img-fluid rounded mb-3 style-image" />
                <h6 className="fw-semibold">{style.name}</h6>
              </div>
            </Col>
          ))}
        </Row>
        <div className="text-center mt-5">
          <Button variant="dark" size="lg">View All</Button>
        </div>
      </Container>
    </section>
  );
}

export default BrowseByStyle;
