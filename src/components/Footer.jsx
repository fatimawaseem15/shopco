import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer bg-dark text-white pt-5">
      <Container>
        <Row className="gy-4">
          <Col md={4}>
            <h4 className="fw-bold">SHOP.CO</h4>
            <p className="text-muted small mt-3">
              Bringing you the latest fashion trends from top brands with guaranteed quality and style.
            </p>
          </Col>

          <Col xs={6} md={2}>
            <h6 className="fw-semibold">Company</h6>
            <ul className="list-unstyled mt-2 small">
              <li><a href="#">About</a></li>
              <li><a href="#">Features</a></li>
              <li><a href="#">Works</a></li>
              <li><a href="#">Career</a></li>
            </ul>
          </Col>

          <Col xs={6} md={2}>
            <h6 className="fw-semibold">Help</h6>
            <ul className="list-unstyled mt-2 small">
              <li><a href="#">Customer Support</a></li>
              <li><a href="#">Delivery Details</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </Col>

          <Col xs={12} md={4}>
            <h6 className="fw-semibold">Stay Connected</h6>
            <div className="d-flex gap-3 mt-3">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </Col>
        </Row>

        <hr className="my-4 border-light" />
        <p className="text-center small text-muted pb-3 mb-0">© {new Date().getFullYear()} SHOP.CO — All Rights Reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;
