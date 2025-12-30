import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaPlane, FaSearch, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const Home = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: new Date(),
    passengers: 1
  });

  const cities = [
    'Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 
    'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      date: searchData.date.toISOString().split('T')[0],
      passengers: searchData.passengers
    });
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} className="text-center">
              <h1 className="display-4 fw-bold mb-4">
                Find Your Perfect Flight
              </h1>
              <p className="lead mb-5">
                Discover amazing destinations and book your next adventure with FlightBuzz
              </p>
              
              {/* Flight Search Card */}
              <Card className="flight-search-card">
                <Card.Body>
                  <h4 className="mb-4 text-center">Get Your Flight</h4>
                  <Form onSubmit={handleSearch}>
                    <Row>
                      <Col md={3} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">
                            <FaMapMarkerAlt className="me-2" />
                            LEAVING FROM
                          </Form.Label>
                          <Form.Select
                            value={searchData.from}
                            onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                            required
                          >
                            <option value="">Select City</option>
                            {cities.map(city => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      
                      <Col md={3} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">
                            <FaMapMarkerAlt className="me-2" />
                            ARRIVING AT
                          </Form.Label>
                          <Form.Select
                            value={searchData.to}
                            onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                            required
                          >
                            <option value="">Select City</option>
                            {cities.map(city => (
                              <option key={city} value={city}>{city}</option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                      
                      <Col md={3} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">
                            <FaCalendarAlt className="me-2" />
                            LEAVING ON
                          </Form.Label>
                          <DatePicker
                            selected={searchData.date}
                            onChange={(date) => setSearchData({...searchData, date})}
                            minDate={new Date()}
                            dateFormat="dd/MM/yyyy"
                            className="form-control"
                            placeholderText="dd/mm/yyyy"
                          />
                        </Form.Group>
                      </Col>
                      
                      <Col md={3} className="mb-3">
                        <Form.Group>
                          <Form.Label className="fw-bold">PASSENGERS</Form.Label>
                          <Form.Select
                            value={searchData.passengers}
                            onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
                          >
                            {[1,2,3,4,5,6].map(num => (
                              <option key={num} value={num}>{num}</option>
                            ))}
                          </Form.Select>
                        </Form.Group>
                      </Col>
                    </Row>
                    
                    <div className="text-center mt-4">
                      <Button type="submit" size="lg" className="px-5">
                        <FaSearch className="me-2" />
                        Search
                      </Button>
                    </div>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="fw-bold">Why Choose FlightBuzz?</h2>
              <p className="text-muted">Experience the best in air travel booking</p>
            </Col>
          </Row>
          
          <Row>
            <Col md={4} className="text-center mb-4">
              <div className="p-4">
                <FaPlane className="airplane-icon mb-3" />
                <h4>Best Prices</h4>
                <p className="text-muted">Find the most competitive prices for your flights</p>
              </div>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="p-4">
                <FaSearch className="airplane-icon mb-3" />
                <h4>Easy Booking</h4>
                <p className="text-muted">Simple and intuitive booking process</p>
              </div>
            </Col>
            <Col md={4} className="text-center mb-4">
              <div className="p-4">
                <FaMapMarkerAlt className="airplane-icon mb-3" />
                <h4>Wide Coverage</h4>
                <p className="text-muted">Flights to destinations across India</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;
