# Blog Application

A minimal blogging web application with NestJS backend and React frontend.

## Features

- User registration with first and last name
- Create blog posts with auto-generated ID and timestamp
- View all posts with full name, post ID, title, and timestamp
- Comment on posts
- Sort posts by name or ID
- In-memory database storage

## Setup

### NPM Workspace (Recommended for Development)

```bash
# Install all dependencies
npm install

# Run both frontend and backend concurrently
npm run dev
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### Docker (Recommended for Production)

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### Manual Setup

#### Backend (NestJS)

```bash
npm run start:backend
```

#### Frontend (React)

```bash
npm run start:frontend
```

## API Endpoints

- `POST /users/register` - Register a new user
- `POST /posts` - Create a new post
- `GET /posts` - Get all posts
- `POST /comments` - Create a new comment
- `GET /comments/:postId` - Get all comments for a specific post
