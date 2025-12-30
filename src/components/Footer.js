import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPlane, FaFacebook, FaTwitter, FaGithub, FaGoogle } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col md={4}>
            <div className="d-flex align-items-center">
              <FaPlane className="me-2" size={24} />
              <span className="fw-bold fs-5">FlightBuzz</span>
            </div>
            <p className="mt-2 mb-0 text-muted">
              Your trusted partner for air travel booking
            </p>
          </Col>
          
          <Col md={4} className="text-center">
            <div className="social-icons">
              <a href="#" className="me-3">
                <FaFacebook />
              </a>
              <a href="#" className="me-3">
                <FaTwitter />
              </a>
              <a href="#" className="me-3">
                <FaGithub />
              </a>
              <a href="#">
                <FaGoogle />
              </a>
            </div>
          </Col>
          
          <Col md={4} className="text-end">
            <div className="d-flex flex-column">
              <a href="/admin" className="text-white text-decoration-none mb-1">Admin</a>
              <a href="#" className="text-white text-decoration-none mb-1">Crew</a>
              <a href="#" className="text-white text-decoration-none">Contact-Us</a>
            </div>
          </Col>
        </Row>
        
        <Row className="mt-4">
          <Col className="text-center">
            <hr className="border-light" />
            <p className="text-muted mb-0">
              © 2024 FlightBuzz. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
