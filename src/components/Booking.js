import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { FaPlane, FaUser, FaCreditCard, FaCheck } from 'react-icons/fa';
import axios from 'axios';

const Booking = () => {
  const { flightId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    passengers: [],
    seatClass: 'ECONOMY',
    paymentMethod: 'CREDIT_CARD'
  });
  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);

  const passengers = parseInt(searchParams.get('passengers')) || 1;

  useEffect(() => {
    fetchFlightDetails();
    initializePassengers();
  }, [flightId]);

  const fetchFlightDetails = async () => {
    try {
      const response = await axios.get(`/api/flights/${flightId}`);
      setFlight(response.data);
    } catch (err) {
      setError('Failed to fetch flight details');
    } finally {
      setLoading(false);
    }
  };

  const initializePassengers = () => {
    const passengerArray = [];
    for (let i = 0; i < passengers; i++) {
      passengerArray.push({
        name: '',
        email: '',
        phone: '',
        passport: ''
      });
    }
    setBookingData(prev => ({ ...prev, passengers: passengerArray }));
  };

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...bookingData.passengers];
    updatedPassengers[index][field] = value;
    setBookingData(prev => ({ ...prev, passengers: updatedPassengers }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setStep(3);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Please login to book a flight.');
        return;
      }

      // Use the flight's departureTime as travelDate to match backend LocalDateTime.parse
      const toLocalDateTimeString = (value) => {
        try {
          const iso = new Date(value).toISOString();
          let clean = iso.replace('Z', '');
          if (clean.includes('.')) {
            clean = clean.substring(0, clean.indexOf('.'));
          }
          return clean; // yyyy-MM-ddTHH:mm:ss
        } catch {
          return null;
        }
      };
      const travelDate = flight?.departureTime ? toLocalDateTimeString(flight.departureTime) : null;
      const payload = {
        flightId: flight?.id,
        numberOfSeats: passengers,
        travelDate: travelDate,
        seatClass: bookingData.seatClass,
        passengers: bookingData.passengers
      };

      const response = await axios.post('/api/bookings', payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.status === 200) {
        navigate('/my-bookings');
      } else {
        setError('Booking failed. Please try again.');
      }
    } catch (err) {
      if (err?.response?.status === 401 || err?.response?.status === 403) {
        setError('Session expired or unauthorized. Please login again.');
        return;
      }
      const message = err?.response?.data?.message || 'Booking failed. Please try again.';
      setError(message);
    }
  };

  const calculateTotal = () => {
    const basePrice = flight?.price || 0;
    let multiplier = 1;
    
    switch (bookingData.seatClass) {
      case 'BUSINESS':
        multiplier = 1.5;
        break;
      case 'FIRST':
        multiplier = 2.5;
        break;
      default:
        multiplier = 1;
    }
    
    return basePrice * passengers * multiplier;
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
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card>
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0">
                <FaPlane className="me-2" />
                Flight Booking
              </h4>
            </Card.Header>
            <Card.Body>
              {error && <Alert variant="danger">{error}</Alert>}
              
              {/* Flight Details */}
              <Card className="mb-4">
                <Card.Body>
                  <Row>
                    <Col md={6}>
                      <h6>Flight Details</h6>
                      <p className="mb-1"><strong>{flight?.airline}</strong> - {flight?.flightNumber}</p>
                      <p className="mb-1">{flight?.source} → {flight?.destination}</p>
                      <p className="mb-0">{flight?.departureTime} - {flight?.arrivalTime}</p>
                    </Col>
                    <Col md={6} className="text-end">
                      <h6>Price Details</h6>
                      <p className="mb-1">Base Price: ₹{flight?.price?.toLocaleString()}</p>
                      <p className="mb-1">Passengers: {passengers}</p>
                      <p className="mb-0"><strong>Total: ₹{calculateTotal().toLocaleString()}</strong></p>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>

              <Form onSubmit={handleSubmit}>
                {/* Step 1: Passenger Details */}
                {step === 1 && (
                  <div>
                    <h5 className="mb-3">
                      <FaUser className="me-2" />
                      Passenger Details
                    </h5>
                    {bookingData.passengers.map((passenger, index) => (
                      <Card key={index} className="mb-3">
                        <Card.Header>
                          <h6 className="mb-0">Passenger {index + 1}</h6>
                        </Card.Header>
                        <Card.Body>
                          <Row>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                  type="text"
                                  value={passenger.name}
                                  onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                                  required
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                  type="email"
                                  value={passenger.email}
                                  onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                                  required
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                          <Row>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                  type="tel"
                                  value={passenger.phone}
                                  onChange={(e) => handlePassengerChange(index, 'phone', e.target.value)}
                                  required
                                />
                              </Form.Group>
                            </Col>
                            <Col md={6}>
                              <Form.Group className="mb-3">
                                <Form.Label>Passport Number</Form.Label>
                                <Form.Control
                                  type="text"
                                  value={passenger.passport}
                                  onChange={(e) => handlePassengerChange(index, 'passport', e.target.value)}
                                  required
                                />
                              </Form.Group>
                            </Col>
                          </Row>
                        </Card.Body>
                      </Card>
                    ))}
                    <Button variant="primary" onClick={() => setStep(2)}>
                      Continue to Seat Selection
                    </Button>
                  </div>
                )}

                {/* Step 2: Seat Selection */}
                {step === 2 && (
                  <div>
                    <h5 className="mb-3">
                      <FaPlane className="me-2" />
                      Seat Selection
                    </h5>
                    <Form.Group className="mb-4">
                      <Form.Label>Seat Class</Form.Label>
                      <div>
                        <Form.Check
                          type="radio"
                          name="seatClass"
                          id="economy"
                          label="Economy Class"
                          value="ECONOMY"
                          checked={bookingData.seatClass === 'ECONOMY'}
                          onChange={(e) => setBookingData(prev => ({ ...prev, seatClass: e.target.value }))}
                        />
                        <Form.Check
                          type="radio"
                          name="seatClass"
                          id="business"
                          label="Business Class (1.5x price)"
                          value="BUSINESS"
                          checked={bookingData.seatClass === 'BUSINESS'}
                          onChange={(e) => setBookingData(prev => ({ ...prev, seatClass: e.target.value }))}
                        />
                        <Form.Check
                          type="radio"
                          name="seatClass"
                          id="first"
                          label="First Class (2.5x price)"
                          value="FIRST"
                          checked={bookingData.seatClass === 'FIRST'}
                          onChange={(e) => setBookingData(prev => ({ ...prev, seatClass: e.target.value }))}
                        />
                      </div>
                    </Form.Group>
                    
                    <div className="d-flex justify-content-between">
                      <Button variant="outline-secondary" onClick={() => setStep(1)}>
                        Back
                      </Button>
                      <Button variant="primary" onClick={() => setStep(3)}>
                        Continue to Payment
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <div>
                    <h5 className="mb-3">
                      <FaCreditCard className="me-2" />
                      Payment Details
                    </h5>
                    
                    <Card className="mb-4">
                      <Card.Body>
                        <h6>Booking Summary</h6>
                        <p className="mb-1">Flight: {flight?.airline} {flight?.flightNumber}</p>
                      <p className="mb-1">Route: {flight?.source} → {flight?.destination}</p>
                      <p className="mb-1">Date: {(() => {
                        try {
                          const dt = flight?.departureTime;
                          return dt ? new Date(dt).toLocaleString() : '-';
                        } catch { return '-'; }
                      })()}</p>
                        <p className="mb-1">Passengers: {passengers}</p>
                        <p className="mb-1">Class: {bookingData.seatClass}</p>
                        <p className="mb-0"><strong>Total Amount: ₹{calculateTotal().toLocaleString()}</strong></p>
                      </Card.Body>
                    </Card>

                    <Form.Group className="mb-4">
                      <Form.Label>Payment Method</Form.Label>
                      <Form.Select
                        value={bookingData.paymentMethod}
                        onChange={(e) => setBookingData(prev => ({ ...prev, paymentMethod: e.target.value }))}
                      >
                        <option value="CREDIT_CARD">Credit Card</option>
                        <option value="DEBIT_CARD">Debit Card</option>
                        <option value="NET_BANKING">Net Banking</option>
                        <option value="UPI">UPI</option>
                      </Form.Select>
                    </Form.Group>

                    <div className="d-flex justify-content-between">
                      <Button variant="outline-secondary" onClick={() => setStep(2)}>
                        Back
                      </Button>
                      <Button variant="success" type="submit">
                        <FaCheck className="me-2" />
                        Confirm Booking
                      </Button>
                    </div>
                  </div>
                )}
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Booking;
