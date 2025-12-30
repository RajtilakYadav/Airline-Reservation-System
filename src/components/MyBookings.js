import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Button, Spinner, Alert } from 'react-bootstrap';
import { FaPlane, FaCalendar, FaRupeeSign, FaTimes } from 'react-icons/fa';
import axios from 'axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        setError(null);
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Please login to view bookings.');
          setLoading(false);
          return;
        }
        const response = await axios.get('/api/bookings', {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Bookings response:', response.data);
        // response.data is an array of Booking with nested flight
        const mapped = (response.data || []).map(b => {
          console.log('Booking object:', b);
          console.log('Flight object:', b.flight);
          console.log('User object:', b.user);
          return {
            id: b.bookingId || b.id,
            flightNumber: b.flight?.flightNumber || 'N/A',
            airline: b.flight?.airline || 'N/A',
            source: b.flight?.source || 'N/A',
            destination: b.flight?.destination || 'N/A',
            date: (() => { try { return b.travelDate ? new Date(b.travelDate).toLocaleDateString() : '-'; } catch { return '-'; } })(),
            time: (() => { try { return b.travelDate ? new Date(b.travelDate).toLocaleTimeString() : '-'; } catch { return '-'; } })(),
            passengers: b.numberOfSeats || 0,
            amount: b.totalAmount || 0,
            status: b.status || 'UNKNOWN',
            seatClass: b.seatClass || 'ECONOMY',
            passengerDetails: b.passengers || [],
            userName: b.user?.name || 'N/A',
            userEmail: b.user?.email || 'N/A'
          };
        });
        console.log('Mapped bookings:', mapped);
        setBookings(mapped);
      } catch (e) {
        console.error('Error loading bookings:', e);
        console.error('Error response:', e?.response);
        console.error('Error data:', e?.response?.data);
        setError(e?.response?.data?.message || e?.message || 'Failed to load bookings.');
      } finally {
        setLoading(false);
      }
    };
    loadBookings();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <Badge bg="success">Confirmed</Badge>;
      case 'CANCELLED':
        return <Badge bg="danger">Cancelled</Badge>;
      case 'PENDING':
        return <Badge bg="warning">Pending</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const getSeatClassBadge = (seatClass) => {
    const classes = {
      'ECONOMY': 'seat-class-economy',
      'BUSINESS': 'seat-class-business',
      'FIRST': 'seat-class-first'
    };
    return <span className={`seat-class-badge ${classes[seatClass]}`}>{seatClass}</span>;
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
          <h2 className="fw-bold">My Bookings</h2>
          <p className="text-muted">View and manage your flight bookings</p>
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-4">{error}</Alert>
      )}

      {bookings.length === 0 ? (
        <Card className="text-center p-5">
          <Card.Body>
            <FaPlane className="airplane-icon mb-3" />
            <h4>No bookings found</h4>
            <p className="text-muted">You haven't made any bookings yet</p>
          </Card.Body>
        </Card>
      ) : (
        <Row>
          {bookings.map((booking) => (
            <Col key={booking.id} lg={12} className="mb-3">
              <Card className="flight-card">
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={3}>
                      <div className="d-flex align-items-center">
                        <FaPlane className="airplane-icon me-3" />
                        <div>
                          <h5 className="mb-1">{booking.airline}</h5>
                          <small className="text-muted">{booking.flightNumber}</small>
                        </div>
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <div>
                        <div className="fw-bold">{booking.source} → {booking.destination}</div>
                        <small className="text-muted">
                          <FaCalendar className="me-1" />
                          {booking.date}
                        </small>
                        {booking.userName && booking.userName !== 'N/A' && (
                          <div className="mt-1">
                            <small className="text-info">Booked by: {booking.userName}</small>
                          </div>
                        )}
                      </div>
                    </Col>
                    
                    <Col md={3}>
                      <div>
                        <div className="fw-bold">{booking.time}</div>
                        <small className="text-muted">{booking.passengers} passenger(s)</small>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div>
                        <div className="fw-bold">Passengers</div>
                        <small className="text-muted">
                          {booking.passengerDetails && booking.passengerDetails.length > 0 ? (
                            booking.passengerDetails.map((p, idx) => (
                              <div key={idx}>{p.name} • {p.email} • {p.phone} • {p.passport}</div>
                            ))
                          ) : (
                            '—'
                          )}
                        </small>
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <div className="text-center">
                        {getSeatClassBadge(booking.seatClass)}
                      </div>
                    </Col>
                    
                    <Col md={2}>
                      <div className="text-center">
                        <div className="price-tag mb-2">
                          <FaRupeeSign className="me-1" />
                          {booking.amount.toLocaleString()}
                        </div>
                        {getStatusBadge(booking.status)}
                      </div>
                    </Col>
                    
                    <Col md={1}>
                      <div className="text-center">
                        <Button variant="outline-danger" size="sm">
                          <FaTimes />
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

export default MyBookings;
