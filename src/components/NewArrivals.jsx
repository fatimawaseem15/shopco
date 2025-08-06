import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ProductCard from './ProductCard';
import product1 from '../assets/product1.jpg'; // Use your own image files
import product2 from '../assets/product2.jpg';
import product3 from '../assets/product3.jpg';
import product4 from '../assets/product4.jpg';

function NewArrivals() {
  const products = [
    {
      image: product1,
      name: 'T-shirt with Tape Details',
      rating: 4.5,
      price: 120,
    },
    {
      image: product2,
      name: 'Skinny Fit Jeans',
      rating: 3.5,
      price: 240,
      oldPrice: 260,
    },
    {
      image: product3,
      name: 'Checkered Shirt',
      rating: 4.4,
      price: 180,
    },
    {
      image: product4,
      name: 'Sleeve Striped T-shirt',
      rating: 4.1,
      price: 130,
      oldPrice: 160,
    },
  ];

  return (
    <section className="py-5 bg-white">
      <Container>
        <h2 className="fw-bold mb-4 text-center">New Arrivals</h2>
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

export default NewArrivals;
