# Synergia Event Booking API

REST API built with Node.js, Express and MongoDB.

## Setup
1. Clone the repo
2. Run `npm install`
3. Create `.env` file:
MONGODB_URI=your_mongodb_connection_string
PORT=5000
4. Run `npm run dev`

## Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/bookings | Get all bookings |
| POST | /api/bookings | Create a booking |
| GET | /api/bookings/:id | Get booking by ID |
| PUT | /api/bookings/:id | Update a booking |
| DELETE | /api/bookings/:id | Cancel a booking |
| GET | /api/bookings/search?email=xyz | Search by email |
| GET | /api/bookings/filter?event=Synergia | Filter by event |