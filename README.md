# Movie Website (Full-Stack)

## Project overview
Movie Website with authentication and reviews.
- Backend: Node.js + Express.js
- Database: MongoDB (Atlas in production) + Mongoose
- Auth: JWT + bcrypt
- Validation: Joi
- External API: TMDB (movies + trailers)
- Reviews/ratings are stored in our MongoDB and shown on our website.

## Setup & installation (local)
1) Install:
```bash
npm install
```

2) Create .env:
````
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/movieDB
JWT_SECRET=supersecretkey
TMDB_KEY=YOUR_TMDB_API_KEY
````

3) Run: 
```bash
npm run dev
```

Open:
```
http://localhost:3000/register.html

http://localhost:3000/login.html
```

## API documentation
### Auth (Public)

POST /api/auth/register

POST /api/auth/login

### Users (Private)

GET /api/users/profile

PUT /api/users/profile

### Movies (Public, TMDB)

GET /api/movies/search?query=...

GET /api/movies/:id

GET /api/movies/:id/videos

### Reviews (Second resource)

**Private CRUD:**

POST /api/reviews

GET /api/reviews

GET /api/reviews/:id

PUT /api/reviews/:id

DELETE /api/reviews/:id

**Public list by movie:**

GET /api/reviews/movie/:tmdbId

## Deployed link
https://webback-final-movie.onrender.com
