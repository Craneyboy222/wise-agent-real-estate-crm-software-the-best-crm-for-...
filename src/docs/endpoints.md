# API Endpoints

## User Endpoints

- **GET /api/users**: Retrieves a list of users.
  - **Response**: 200 OK

- **POST /api/users**: Creates a new user.
  - **Request Body**: JSON object with `name`, `email`, and `password`.
  - **Response**: 201 Created

## Contact Endpoints

- **GET /api/contacts**: Retrieves a list of contacts.
  - **Response**: 200 OK

- **POST /api/contacts**: Creates a new contact.
  - **Request Body**: JSON object with `name`, `email`, and `phone`.
  - **Response**: 201 Created

## Lead Endpoints

- **GET /api/leads**: Retrieves a list of leads.
  - **Response**: 200 OK

- **POST /api/leads**: Creates a new lead.
  - **Request Body**: JSON object with `contactId` and `status`.
  - **Response**: 201 Created

## Task Endpoints

- **GET /api/tasks**: Retrieves a list of tasks.
  - **Response**: 200 OK

- **POST /api/tasks**: Creates a new task.
  - **Request Body**: JSON object with `title`, `dueDate`, and `status`.
  - **Response**: 201 Created