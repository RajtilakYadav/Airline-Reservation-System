# MongoDB Setup Guide for Airline Reservation System

## Prerequisites

1. **MongoDB Community Server** - Download and install from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
2. **Java 17 or higher** - Required for Spring Boot application
3. **Maven** - For building the project

## Installation Steps

### 1. Install MongoDB Community Server

#### Windows:
1. Download MongoDB Community Server from the official website
2. Run the installer and follow the setup wizard
3. Choose "Complete" installation
4. Install MongoDB Compass (optional but recommended for database management)
5. MongoDB will be installed as a Windows service and will start automatically

#### macOS:
```bash
# Using Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

#### Linux (Ubuntu):
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 2. Verify MongoDB Installation

Open a terminal/command prompt and run:
```bash
mongosh
```

You should see the MongoDB shell prompt. Type `exit` to quit.

### 3. Create Database and Collections

The application will automatically create the database and collections when it starts. However, you can also create them manually:

```javascript
// Connect to MongoDB
mongosh

// Switch to flightbuzz database
use flightbuzz

// Create collections (optional - will be created automatically)
db.createCollection("users")
db.createCollection("flights")
db.createCollection("bookings")

// Exit MongoDB shell
exit
```

## Environment Configuration

The application uses a `.env` file for configuration. The default configuration is:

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

## Running the Application

1. **Start MongoDB** (if not running as a service):
   ```bash
   # Windows
   net start MongoDB
   
   # macOS
   brew services start mongodb/brew/mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

2. **Start the Application**:
   ```bash
   # Windows
   start_system.bat
   
   # Or manually
   cd backend
   mvn spring-boot:run
   ```

3. **Access the Application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080

## MongoDB Compass (Optional)

MongoDB Compass is a GUI for MongoDB that makes it easy to explore and manipulate your data:

1. Download MongoDB Compass from [MongoDB Download Center](https://www.mongodb.com/try/download/compass)
2. Install and open MongoDB Compass
3. Connect to: `mongodb://localhost:27017`
4. Navigate to the `flightbuzz` database to view collections

## Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running**:
   ```bash
   # Windows
   net start | findstr MongoDB
   
   # macOS/Linux
   ps aux | grep mongod
   ```

2. **Check MongoDB logs**:
   ```bash
   # Windows
   # Check Event Viewer for MongoDB service logs
   
   # macOS/Linux
   sudo tail -f /var/log/mongodb/mongod.log
   ```

3. **Verify port 27017 is not blocked**:
   ```bash
   # Windows
   netstat -an | findstr 27017
   
   # macOS/Linux
   netstat -an | grep 27017
   ```

### Application Issues

1. **Check application logs** for MongoDB connection errors
2. **Verify .env file** exists and has correct MongoDB URI
3. **Ensure MongoDB is running** before starting the application

## Data Backup and Restore

### Backup Database:
```bash
mongodump --db flightbuzz --out backup/
```

### Restore Database:
```bash
mongorestore --db flightbuzz backup/flightbuzz/
```

## Security Considerations

1. **Change default JWT secret** in the `.env` file
2. **Enable MongoDB authentication** for production use
3. **Use environment variables** for sensitive configuration
4. **Regular backups** of your database

## Production Deployment

For production deployment:

1. **Use MongoDB Atlas** (cloud-hosted MongoDB) or set up a production MongoDB server
2. **Enable authentication** and use connection strings with credentials
3. **Set up proper firewall rules**
4. **Configure SSL/TLS** for secure connections
5. **Set up monitoring and alerting**
6. **Regular backups and disaster recovery procedures**

