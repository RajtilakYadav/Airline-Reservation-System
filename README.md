# Airline Reservation System

A modern web-based airline reservation system built with Spring Boot, MongoDB, and React.

## Features

### 🛫 Flight Management
- Search flights by source, destination, and date
- View all available flights
- Add new flights (Admin function)
- Real-time seat availability tracking

### 👥 User Management
- User registration and authentication
- JWT-based secure login
- User profile management
- Role-based access control (User/Admin)

### 📋 Booking Management
- Book flights with multiple seat classes (Economy, Business, First Class)
- Cancel bookings
- View booking history
- Automatic booking ID generation

### 📊 Admin Functions
- Add new flights to the system
- View system statistics and revenue reports
- Monitor booking status
- Manage users

### 💾 Data Persistence
- MongoDB database with automatic schema creation
- Environment-based configuration
- Secure data storage

## System Architecture

### Backend (Spring Boot)
- **Spring Boot 3.2.0** - Main framework
- **Spring Data MongoDB** - Database operations
- **Spring Security** - Authentication and authorization
- **JWT** - Token-based authentication
- **MongoDB** - NoSQL database

### Frontend (React)
- **React** - User interface
- **Modern UI/UX** - Responsive design
- **Component-based architecture**

### Core Components

1. **User.java** - User entity with MongoDB annotations
   - Email, password, name, phone
   - Role-based access control
   - Booking history

2. **Flight.java** - Flight entity
   - Flight number, source, destination
   - Departure and arrival times
   - Seat availability and pricing
   - Airline information

3. **Booking.java** - Booking entity
   - Booking details and status
   - Payment information
   - Seat class selection

## Prerequisites

- **Java 17 or higher**
- **MongoDB Community Server**
- **Node.js and npm** (for frontend)
- **Maven** (for backend)

## Installation and Setup

### 1. Database Setup
Follow the [MongoDB Setup Guide](MONGODB_SETUP_GUIDE.md) to install and configure MongoDB.

### 2. Environment Configuration
The application uses a `.env` file for configuration:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/flightbuzz
MONGODB_DATABASE=flightbuzz

# Server Configuration
SERVER_PORT=8080

# JWT Configuration
JWT_SECRET=flightbuzzSecretKey2024
JWT_EXPIRATION=86400000
```

### 3. Running the Application

#### Start Backend:
```bash
# Windows
start_system.bat

# Or manually
cd backend
mvn spring-boot:run
```

#### Start Frontend:
```bash
# Install dependencies (first time only)
npm install

# Start development server
npm start
```

### 4. Access the Application
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Flights
- `GET /api/flights` - Get all flights
- `GET /api/flights/search` - Search flights
- `POST /api/flights` - Add new flight (Admin)
- `GET /api/flights/{id}` - Get flight by ID

### Bookings
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/{id}/cancel` - Cancel booking
- `GET /api/bookings/{id}` - Get booking by ID

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/{id}` - Update user role

## Usage Guide

### User Registration and Login
1. Register a new account with email and password
2. Login with your credentials
3. Access your profile and booking history

### Flight Booking Process
1. Search for available flights
2. Select flight and seat class
3. Choose number of seats
4. Confirm booking with payment

### Admin Functions
1. Login with admin credentials
2. Add new flights to the system
3. View system statistics
4. Manage user accounts

## Data Models

### User
```json
{
  "id": "string",
  "email": "string",
  "name": "string",
  "phone": "string",
  "role": "USER|ADMIN",
  "bookings": []
}
```

### Flight
```json
{
  "id": "string",
  "flightNumber": "string",
  "source": "string",
  "destination": "string",
  "departureTime": "datetime",
  "arrivalTime": "datetime",
  "totalSeats": "number",
  "availableSeats": "number",
  "price": "number",
  "airline": "string"
}
```

### Booking
```json
{
  "id": "string",
  "bookingId": "string",
  "user": "User",
  "flight": "Flight",
  "bookingDate": "datetime",
  "travelDate": "datetime",
  "numberOfSeats": "number",
  "totalAmount": "number",
  "status": "CONFIRMED|CANCELLED|PENDING",
  "seatClass": "ECONOMY|BUSINESS|FIRST",
  "paymentStatus": "PAID|PENDING|FAILED"
}
```

## Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Encryption** - BCrypt password hashing
- **Role-based Access Control** - User and Admin roles
- **CORS Configuration** - Cross-origin resource sharing
- **Input Validation** - Request validation and sanitization

## Error Handling

The system includes comprehensive error handling for:
- Authentication failures
- Database connection issues
- Invalid input validation
- Booking conflicts
- Data integrity checks

## Development

### Backend Development
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend Development
```bash
npm install
npm start
```

### Database Management
- Use MongoDB Compass for database visualization
- Connect to: `mongodb://localhost:27017`
- Database: `flightbuzz`

## Deployment

### Production Considerations
1. **Use MongoDB Atlas** or production MongoDB server
2. **Enable authentication** and use secure connection strings
3. **Set up proper firewall rules**
4. **Configure SSL/TLS** for secure connections
5. **Set up monitoring and alerting**
6. **Regular backups** and disaster recovery procedures

## Support

For setup issues, refer to:
- [MongoDB Setup Guide](MONGODB_SETUP_GUIDE.md)
- Application logs for debugging
- MongoDB documentation

---

**Note:** This is a demonstration system. For production use, additional security measures, proper error handling, and monitoring should be implemented.
