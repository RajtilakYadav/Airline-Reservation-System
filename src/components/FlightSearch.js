import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert } from 'react-bootstrap';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FaPlane, FaClock, FaUsers, FaRupeeSign } from 'react-icons/fa';
import axios from 'axios';

const FlightSearch = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const date = searchParams.get('date');
  const passengers = searchParams.get('passengers');

  useEffect(() => {
    searchFlights();
  }, [from, to, date]);

  const searchFlights = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/flights/search`, {
        params: { 
          source: from, 
          destination: to, 
          departureDate: date ? new Date(date).toISOString() : null
        }
      });
      setFlights(response.data);
    } catch (err) {
      setError('Failed to fetch flights. Please try again.');
      // For demo purposes, show sample flights
      setFlights(getSampleFlights());
    } finally {
      setLoading(false);
    }
  };

  const getSampleFlights = () => {
    return [
      {
        id: 1,
        flightNumber: 'AI101',
        airline: 'Air India',
        source: from || 'Delhi',
        destination: to || 'Mumbai',
        departureTime: '10:00',
        arrivalTime: '12:00',
        price: 5000,
        availableSeats: 45,
        duration: '2h 00m'
      },
      {
        id: 2,
        flightNumber: '6E201',
        airline: 'IndiGo',
        source: from || 'Delhi',
        destination: to || 'Mumbai',
        departureTime: '14:30',
        arrivalTime: '16:45',
        price: 4500,
        availableSeats: 32,
        duration: '2h 15m'
      },
      {
        id: 3,
        flightNumber: 'SG301',
        airline: 'SpiceJet',
        source: from || 'Delhi',
        destination: to || 'Mumbai',
        departureTime: '18:00',
        arrivalTime: '20:15',
        price: 4200,
        availableSeats: 28,
        duration: '2h 15m'
      }
    ];
  };

  const handleBookFlight = (flightId) => {
    navigate(`/booking/${flightId}?passengers=${passengers}`);
  };

  const formatTime = (time) => {
    return time;
  };

  if (loading) {
    return (
      <Container className="mt-5 pt-5">
        <div className="loading-spinner">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-5 pt-5">
      <Row className="mb-4">
        <Col>
          <h2 className="fw-bold">Flight Search Results</h2>
          <p className="text-muted">
            {from} → {to} • {new Date(date).toLocaleDateString()} • {passengers} passenger(s)
          </p>
        </Col>
      </Row>

      {error && (
        <Alert variant="warning" className="mb-4">
          {error}
        </Alert>
      )}

      {flights.length === 0 ? (
        <Card className="text-center p-5">
          <Card.Body>
            <FaPlane className="airplane-icon mb-3" />
            <h4>No flights found</h4>
            <p className="text-muted">Try adjusting your search criteria</p>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {flights.map((flight) => (
            <Col key={flight.id} lg={12} className="mb-3">
              <Card className="flight-card">
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={3}>
                      <div className="d-flex align-items-center">
                        <FaPlane className="airplane-icon me-3" />
                        <div>
                          <h5 className="mb-1">{flight.airline}</h5>
                          <small className="text-muted">{flight.flightNumber}</small>
                        </div>
                      </div>
                    </Col>
                    
                    <Col md={3}>
                      <div className="text-center">
                        <div className="fw-bold">{formatTime(flight.departureTime)}</div>
                        <small className="text-muted">{flight.source}</small>
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <div className="text-center">
                        <div className="text-muted">
                          <FaClock className="me-1" />
                          {flight.duration}
                        </div>
                        <div className="border-top border-2 border-primary mt-1 pt-1">
                          <FaPlane className="text-primary" />
                        </div>
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <div className="text-center">
                        <div className="fw-bold">{formatTime(flight.arrivalTime)}</div>
                        <small className="text-muted">{flight.destination}</small>
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <div className="text-center">
                        <div className="price-tag mb-2">
                          <FaRupeeSign className="me-1" />
                          {flight.price.toLocaleString()}
                        </div>
                        <div className="d-flex align-items-center justify-content-center mb-2">
                          <FaUsers className="me-1 text-muted" />
                          <small className="text-muted">{flight.availableSeats} seats</small>
                        </div>
                        <Button 
                          variant="primary" 
                          size="sm"
                          onClick={() => handleBookFlight(flight.id)}
                          disabled={flight.availableSeats < parseInt(passengers)}
                        >
                          {flight.availableSeats < parseInt(passengers) ? 'Not Available' : 'Book Now'}
                        </Button>
                      </div>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default FlightSearch;
