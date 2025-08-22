# API Reference

This document provides a detailed reference for the API endpoints.

## Authentication

All endpoints require authentication via JWT. Include the token in the `Authorization` header as `Bearer <token>`.

## Error Handling

Standard error responses include:
- **400 Bad Request**: Invalid request format.
- **401 Unauthorized**: Authentication failed or not provided.
- **404 Not Found**: The requested resource could not be found.
- **500 Internal Server Error**: An error occurred on the server.

## Logging

All API requests and responses are logged for auditing and debugging purposes. Logs include timestamp, request data, and response status.

## Security Practices

- **Data Encryption**: All sensitive data is encrypted in transit and at rest.
- **Input Validation**: All inputs are validated to prevent SQL injection and XSS attacks.
- **Access Control**: Role-based access control is enforced across all endpoints.

## Endpoints

### Users
- **GET /api/users**: Retrieve all users.
- **POST /api/users**: Create a new user.

### Contacts
- **GET /api/contacts**: Retrieve all contacts.
- **POST /api/contacts**: Create a new contact.

### Leads
- **GET /api/leads**: Retrieve all leads.
- **POST /api/leads**: Create a new lead.

### Tasks
- **GET /api/tasks**: Retrieve all tasks.
- **POST /api/tasks**: Create a new task.