import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ProductCard from './ProductCard';
import top1 from '../assets/top1.jpg';
import top2 from '../assets/top2.jpg';
import top3 from '../assets/top3.jpg';
import top4 from '../assets/top4.jpg';

function TopSelling() {
  const products = [
    {
      image: top1,
      name: 'Oversized Hoodie',
      rating: 4.8,
      price: 290,
      oldPrice: 340,
    },
    {
      image: top2,
      name: 'Relaxed Fit Shirt',
      rating: 4.3,
      price: 160,
    },
    {
      image: top3,
      name: 'Men\'s Denim Jacket',
      rating: 4.6,
      price: 350,
    },
    {
      image: top4,
      name: 'Basic White Tee',
      rating: 4.0,
      price: 99,
      oldPrice: 129,
    },
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold mb-4 text-center">Top Selling</h2>
        <Row className="g-4">
          {products.map((product, index) => (
            <Col xs={12} sm={6} md={3} key={index}>
              <ProductCard {...product} />
            </Col>
          ))}
        </Row>
        <div className="text-center mt-4">
          <Button variant="outline-dark">View All</Button>
        </div>
      </Container>
    </section>
  );
}

export default TopSelling;
