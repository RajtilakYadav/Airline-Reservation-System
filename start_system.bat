@echo off
echo ========================================
echo   Airline Reservation System Startup
echo ========================================
echo.

echo Starting with MongoDB Database...
echo Make sure MongoDB is running on localhost:27017
echo.
cd backend
mvn spring-boot:run
goto end

:end
pause
