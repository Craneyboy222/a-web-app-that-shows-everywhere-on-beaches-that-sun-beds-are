# API Endpoints Documentation

## Overview
This document provides details about the API endpoints available in the Sun Bed Rental application. Each endpoint is described with its purpose, HTTP method, URL, parameters, and expected responses.

## Endpoints

### GET /api/beaches
Retrieve a list of all beaches available on the platform.

#### Response
- **200 OK**: A list of beaches with their details.

### GET /api/beaches/:id
Retrieve details of a specific beach using its unique ID.

#### Parameters
- **id** (path): The unique identifier of the beach.

#### Response
- **200 OK**: Details of the specified beach.

### GET /api/sunbeds
Retrieve available sun beds with optional filters for location, price, and amenities.

#### Response
- **200 OK**: A list of available sun beds.

### POST /api/bookings
Create a new booking for a sun bed.

#### Request Body
- **user_id**: ID of the user making the booking.
- **sunbed_id**: ID of the sun bed to be booked.
- **booking_date**: Date of the booking.

#### Response
- **201 Created**: Booking created successfully.

### GET /api/bookings/:id
Retrieve details of a specific booking.

#### Parameters
- **id** (path): The unique identifier of the booking.

#### Response
- **200 OK**: Details of the specified booking.

### POST /api/users/register
Register a new user on the platform.

#### Request Body
- **username**: Unique username for the user.
- **password**: Secure password for the account.
- **email**: User's email address.

#### Response
- **201 Created**: User registered successfully.

### POST /api/users/login
Authenticate a user and provide a token for session management.

#### Request Body
- **username**: The username of the user.
- **password**: The password of the user.

#### Response
- **200 OK**: Authentication successful with a JWT token.

### GET /api/reviews
Retrieve reviews for a specific beach.

#### Response
- **200 OK**: A list of reviews for the specified beach.

### POST /api/reviews
Submit a new review for a beach.

#### Request Body
- **user_id**: ID of the user submitting the review.
- **beach_id**: ID of the beach being reviewed.
- **rating**: Rating for the beach (1 to 5).
- **comment**: Additional comments about the beach.

#### Response
- **201 Created**: Review submitted successfully.