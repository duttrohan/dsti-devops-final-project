# User API Web Application

A Node.js web application exposing REST APIs to create, retrieve, update and delete user information stored in a Redis database.

## Functionality

1. Start an Express web server.
2. Create a user.
3. Retrieve a user by username.
4. Update user information, including partial updates.
5. Delete a user.
6. Prevent duplicate user creation.
7. Handle invalid requests and non-existent users.
8. Check application health.
9. View interactive API documentation through Swagger UI.

## Technology Stack

- **Runtime:** Node.js
- **Backend:** Express.js
- **Database:** Redis
- **API documentation:** Swagger UI
- **Testing:** Mocha, Chai and Chai HTTP
- **Code quality:** ESLint
- **Containerization:** Docker (for Redis)

## Installation

### 1. Install Node.js

Download Node.js from:

https://nodejs.org/en/download/

### 2. Start Redis

Redis must be running before starting the application.

Using Docker, create and start a Redis container:

```bash
docker run -d --name dsti-redis -p 6379:6379 redis:7-alpine
```

If the container already exists but is stopped, use:

```bash
docker start dsti-redis
```

Verify Redis:

```bash
docker exec dsti-redis redis-cli ping
```

Expected output:

```text
PONG
```

### 3. Install application dependencies

From the application root directory, run:

```bash
npm install
```

## Usage

### 1. Start the application

```bash
npm start
```

The application will be available at:

http://localhost:3000

### 2. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user` | Create a new user |
| GET | `/user/:username` | Retrieve a user |
| PUT | `/user/:username` | Update user information |
| DELETE | `/user/:username` | Delete a user |
| GET | `/health` | Check application health |

### 3. Create a user — POST

Request:

```json
{
  "username": "testuser",
  "firstname": "Test",
  "lastname": "Student"
}
```

Endpoint:

```text
POST http://localhost:3000/user
```

Expected success response:

```json
{
  "status": "success",
  "msg": "OK"
}
```

HTTP status: `201 Created`

### 4. Retrieve a user — GET

Endpoint:

```text
GET http://localhost:3000/user/testuser
```

Expected response:

```json
{
  "status": "success",
  "msg": {
    "firstname": "Test",
    "lastname": "Student"
  }
}
```

HTTP status: `200 OK`

### 5. Update a user — PUT

Endpoint:

```text
PUT http://localhost:3000/user/testuser
```

Request body:

```json
{
  "lastname": "Updated"
}
```

Expected success response:

```json
{
  "status": "success",
  "msg": "OK"
}
```

HTTP status: `200 OK`

Partial updates are supported: only the fields provided in the request body are modified.

### 6. Delete a user — DELETE

Endpoint:

```text
DELETE http://localhost:3000/user/testuser
```

Expected success response:

```json
{
  "status": "success",
  "msg": 1
}
```

HTTP status: `200 OK`

### 7. Health check

Open:

http://localhost:3000/health

Expected response:

```json
{
  "status": "success",
  "message": "Application is healthy"
}
```

HTTP status: `200 OK`

### 8. Swagger API documentation

Open:

http://localhost:3000/api-docs

Swagger UI provides interactive documentation for all four CRUD endpoints.

## Testing

### 1. Run automated tests

From the application root directory:

```bash
npm test
```

The test suite covers:

- Configuration loading.
- Redis connection.
- Redis read and write operations.
- User creation.
- Invalid user parameters.
- Duplicate-user prevention.
- User retrieval.
- User updates.
- Partial updates.
- Empty update requests.
- User deletion.
- Non-existent user handling.
- Health-check endpoint.
- Swagger documentation endpoint.

**Latest verified result: 26 passing automated tests.**

### 2. Run ESLint

To check code quality:

```bash
npx eslint src test
```

A successful run produces no output.

## API Error Handling

The application handles the following situations:

| HTTP Status | Description |
|---|---|
| 400 | Invalid parameters, duplicate username or invalid update request |
| 404 | Requested user does not exist |
| 200 | Successful retrieval, update or deletion |
| 201 | Successful user creation |

## Project Status

The application currently supports complete CRUD functionality with Redis integration, health checking, Swagger documentation and automated testing.