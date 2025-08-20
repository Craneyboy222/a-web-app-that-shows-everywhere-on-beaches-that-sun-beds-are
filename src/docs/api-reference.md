# Sun Bed Rental API Reference

## Introduction
This API reference provides detailed information about the endpoints available in the Sun Bed Rental application, including request and response formats, authentication, and error handling.

## Authentication
The API uses JSON Web Tokens (JWT) to authenticate requests. Pass the token in the `Authorization` header as a Bearer token.

```
Authorization: Bearer <token>
```

## Error Handling
All API responses include a status code and, in case of an error, a message detailing the issue.

### Common Error Codes
- **400 Bad Request**: The server could not understand the request due to invalid syntax.
- **401 Unauthorized**: Authentication is required and has failed or has not yet been provided.
- **403 Forbidden**: The client does not have access rights to the content.
- **404 Not Found**: The server can not find the requested resource.
- **500 Internal Server Error**: The server has encountered a situation it doesn't know how to handle.

## API Endpoints

### Beaches
- **GET /api/beaches**: Retrieve all beaches.
- **GET /api/beaches/:id**: Retrieve details of a specific beach.

### Sun Beds
- **GET /api/sunbeds**: Retrieve available sun beds with filters.

### Bookings
- **POST /api/bookings**: Create a new booking.
- **GET /api/bookings/:id**: Retrieve a specific booking.

### Users
- **POST /api/users/register**: Register a new user.
- **POST /api/users/login**: Authenticate a user.

### Reviews
- **GET /api/reviews**: Retrieve reviews for a beach.
- **POST /api/reviews**: Submit a new review.

## Example Requests

### Retrieve All Beaches
```
GET /api/beaches
```

#### Response
```
200 OK
[
  {
    "id": 1,
    "name": "Sunny Beach",
    "location": "POINT(40.7128 -74.0060)",
    "description": "A beautiful sunny beach with clear waters."
  }
]
```

### Create a Booking
```
POST /api/bookings
Authorization: Bearer <token>
Content-Type: application/json

{
  "user_id": 1,
  "sunbed_id": 10,
  "booking_date": "2023-07-21",
  "status": "confirmed"
}
```

#### Response
```
201 Created
{
  "id": 1,
  "user_id": 1,
  "sunbed_id": 10,
  "booking_date": "2023-07-21",
  "status": "confirmed"
}
```

## Security Considerations
- Ensure all sensitive data is transmitted over HTTPS.
- Validate and sanitize all inputs to prevent SQL Injection and XSS attacks.
- Employ rate limiting to prevent abuse of the API.

For any questions or support, please contact our development team at dev-support@sunbedrental.com.