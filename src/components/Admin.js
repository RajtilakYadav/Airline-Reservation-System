import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Modal, Alert, Spinner } from 'react-bootstrap';
import { FaPlane, FaUsers, FaChartBar, FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const Admin = () => {
  const { token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [showAddFlight, setShowAddFlight] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [stats, setStats] = useState({
    totalFlights: 0,
    totalBookings: 0,
    totalRevenue: 0,
    totalUsers: 0
  });
  const [flights, setFlights] = useState([]);
  const [newFlight, setNewFlight] = useState({
    flightNumber: '',
    airline: '',
    source: '',
    destination: '',
    departureTime: null,
    arrivalTime: null,
    price: '',
    totalSeats: ''
  });

  // Fetch stats from backend
  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const response = await axios.get('/api/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setStatsLoading(false);
    }
  };

  // Fetch flights from backend
  const fetchFlights = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/flights');
      setFlights(response.data);
    } catch (err) {
      console.error('Error fetching flights:', err);
      setError('Failed to load flights');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchStats();
      fetchFlights();
    }
  }, [token]);

  const handleAddFlight = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Check if user is authenticated and is admin
    if (!token) {
      setError('Please login to add flights');
      return;
    }

    // Validate required fields
    if (!newFlight.flightNumber || !newFlight.airline || !newFlight.source || 
        !newFlight.destination || !newFlight.departureTime || !newFlight.arrivalTime ||
        !newFlight.price || !newFlight.totalSeats) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // Format dates for backend - ensure proper ISO format
      const departureDateTime = new Date(newFlight.departureTime);
      const arrivalDateTime = new Date(newFlight.arrivalTime);

      // Check if dates are valid
      if (isNaN(departureDateTime.getTime()) || isNaN(arrivalDateTime.getTime())) {
        setError('Please select valid departure and arrival dates');
        return;
      }

      // Format to ISO string and remove milliseconds and Z for LocalDateTime parsing
      const formatForBackend = (date) => {
        const isoString = date.toISOString();
        // Remove milliseconds and Z, keep format like "2024-11-01T10:30:00"
        return isoString.split('.')[0];
      };

      // Combine date and time
      const flightData = {
        flightNumber: newFlight.flightNumber.trim(),
        airline: newFlight.airline.trim(),
        source: newFlight.source.trim(),
        destination: newFlight.destination.trim(),
        departureTime: formatForBackend(departureDateTime),
        arrivalTime: formatForBackend(arrivalDateTime),
        price: parseFloat(newFlight.price),
        totalSeats: parseInt(newFlight.totalSeats)
      };

      console.log('Token:', token ? 'Present' : 'Missing');
      console.log('Sending flight data:', flightData);
      
      const response = await axios.post('/api/flights', flightData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('Flight added successfully:', response.data);
      setSuccess('Flight added successfully!');
      setShowAddFlight(false);
      setNewFlight({
        flightNumber: '',
        airline: '',
        source: '',
        destination: '',
        departureTime: null,
        arrivalTime: null,
        price: '',
        totalSeats: ''
      });
      
      // Refresh flights list
      fetchFlights();
      fetchStats();
    } catch (err) {
      console.error('Error adding flight:', err);
      console.error('Error response:', err.response?.data);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to add flight. Please try again.';
      setError(errorMessage);
    }
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'N/A';
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (date) => {
    if (!date) return null;
    return new Date(date);
  };

  return (
    <Container className="mt-5 pt-5">
      <Row className="mb-4">
        <Col>
          <h2 className="fw-bold">Admin Dashboard</h2>
          <p className="text-muted">Manage flights and view system statistics</p>
        </Col>
      </Row>

      {/* Alerts */}
      {error && (
        <Alert variant="danger" onClose={() => setError('')} dismissible>
          {error}
        </Alert>
      )}
      {success && (
        <Alert variant="success" onClose={() => setSuccess('')} dismissible>
          {success}
        </Alert>
      )}

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col md={3} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <FaPlane className="text-primary mb-2" size={30} />
              {statsLoading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                <>
                  <h4>{stats.totalFlights}</h4>
                  <p className="text-muted mb-0">Total Flights</p>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <FaUsers className="text-info mb-2" size={30} />
              {statsLoading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                <>
                  <h4>{stats.totalBookings}</h4>
                  <p className="text-muted mb-0">Total Bookings</p>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <FaChartBar className="text-success mb-2" size={30} />
              {statsLoading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                <>
                  <h4>₹{stats.totalRevenue?.toLocaleString('en-IN') || 0}</h4>
                  <p className="text-muted mb-0">Total Revenue</p>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <FaUsers className="text-warning mb-2" size={30} />
              {statsLoading ? (
                <Spinner animation="border" size="sm" />
              ) : (
                <>
                  <h4>{stats.totalUsers}</h4>
                  <p className="text-muted mb-0">Total Users</p>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Flight Management */}
      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Flight Management</h5>
          <Button variant="primary" onClick={() => setShowAddFlight(true)}>
            <FaPlus className="me-2" />
            Add Flight
          </Button>
        </Card.Header>
        <Card.Body>
          {loading ? (
            <div className="text-center py-4">
              <Spinner animation="border" />
              <p className="mt-2">Loading flights...</p>
            </div>
          ) : flights.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No flights found. Add a new flight to get started.</p>
            </div>
          ) : (
            <Table responsive striped hover>
              <thead>
                <tr>
                  <th>Flight No.</th>
                  <th>Airline</th>
                  <th>Route</th>
                  <th>Departure</th>
                  <th>Arrival</th>
                  <th>Price</th>
                  <th>Available Seats</th>
                  <th>Total Seats</th>
                </tr>
              </thead>
              <tbody>
                {flights.map((flight) => (
                  <tr key={flight.id}>
                    <td>{flight.flightNumber}</td>
                    <td>{flight.airline}</td>
                    <td>{flight.source} → {flight.destination}</td>
                    <td>{formatDateTime(flight.departureTime)}</td>
                    <td>{formatDateTime(flight.arrivalTime)}</td>
                    <td>₹{flight.price?.toLocaleString('en-IN')}</td>
                    <td>{flight.availableSeats || flight.totalSeats}</td>
                    <td>{flight.totalSeats}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      {/* Add Flight Modal */}
      <Modal show={showAddFlight} onHide={() => setShowAddFlight(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add New Flight</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddFlight}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Flight Number *</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., AI101"
                    value={newFlight.flightNumber}
                    onChange={(e) => setNewFlight({...newFlight, flightNumber: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Airline *</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., Air India"
                    value={newFlight.airline}
                    onChange={(e) => setNewFlight({...newFlight, airline: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Source City *</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., Delhi"
                    value={newFlight.source}
                    onChange={(e) => setNewFlight({...newFlight, source: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Destination City *</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g., Mumbai"
                    value={newFlight.destination}
                    onChange={(e) => setNewFlight({...newFlight, destination: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Departure Date & Time *</Form.Label>
                  <DatePicker
                    selected={newFlight.departureTime}
                    onChange={(date) => setNewFlight({...newFlight, departureTime: date})}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="MMMM d, yyyy h:mm aa"
                    className="form-control"
                    placeholderText="Select departure date and time"
                    required
                    minDate={new Date()}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Arrival Date & Time *</Form.Label>
                  <DatePicker
                    selected={newFlight.arrivalTime}
                    onChange={(date) => setNewFlight({...newFlight, arrivalTime: date})}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    dateFormat="MMMM d, yyyy h:mm aa"
                    className="form-control"
                    placeholderText="Select arrival date and time"
                    required
                    minDate={newFlight.departureTime || new Date()}
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Price (₹) *</Form.Label>
                  <Form.Control
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="e.g., 5000"
                    value={newFlight.price}
                    onChange={(e) => setNewFlight({...newFlight, price: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Total Seats *</Form.Label>
                  <Form.Control
                    type="number"
                    min="1"
                    placeholder="e.g., 180"
                    value={newFlight.totalSeats}
                    onChange={(e) => setNewFlight({...newFlight, totalSeats: e.target.value})}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            
            <div className="text-end">
              <Button variant="secondary" className="me-2" onClick={() => setShowAddFlight(false)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                <FaPlus className="me-2" />
                Add Flight
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Admin;
