# BeatHub Backend

## Deployed URL
https://your-app.onrender.com

## Test Credentials
email: admin@test.com
password: 123456

## Features
- JWT Authentication
- RBAC
- Pagination
- Rate Limiting
- Dockerized
- MongoDB Atlas

## Run Locally
docker build -t beathub .
docker run -p 5000:5000 beathub
# BeatHub 🎵

BeatHub is a backend API for managing music playlists. It allows users to register, log in securely, create playlists, add songs, and manage their music collections efficiently.

## Features

- User Registration
- User Login Authentication
- Password Encryption using bcrypt
- JWT-based Authorization
- Create Playlists
- Add Songs to Playlists
- View User Playlists
- Protected Routes
- Database Integration with Prisma

## Tech Stack

- Node.js
- Express.js
- Prisma ORM
- PostgreSQL / MongoDB
- JWT Authentication
- bcrypt for password hashing

## Project Structure

```bash
beathub/
├── controllers/
├── middleware/
├── routes/
├── prisma/
├── models/
├── utils/
├── app.js
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Move into project directory:

```bash
cd beathub
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file and add:

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
PORT=5000
```

## Database Setup

Run Prisma migration:

```bash
npx prisma migrate dev
```

Generate Prisma client:

```bash
npx prisma generate
```

## Run the Project

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

## API Endpoints

### Authentication

#### Register User

POST `/auth/register`

Request Body:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

#### Login User

POST `/auth/login`

Request Body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

## Playlist Routes

### Create Playlist

POST `/playlist/create`

Headers:

```text
Authorization: Bearer token
```

Request Body:

```json
{
  "title": "My Playlist"
}
```

### Add Song

POST `/songs/add`

Headers:

```text
Authorization: Bearer token
```

Request Body:

```json
{
  "title": "Song Name",
  "artist": "Artist Name"
}
```

### Get Playlists

GET `/playlist`

Headers:

```text
Authorization: Bearer token
```

## Authentication

BeatHub uses:

- bcrypt for password hashing
- JWT for authentication
- Middleware for route protection

## Deployment

Live API URL:

Paste your deployed link here

## Demo Video

Paste your demo video link here

## Future Improvements

- Song search functionality
- Playlist sharing
- Favorite songs feature
- Music recommendations

## Author

Your Name

## License

This project is for educational purposes.