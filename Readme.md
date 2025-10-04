📖 Story Game Backend (Node.js + Express + Prisma)
This is a robust, full-control backend for a story-based gamification application, built with Node.js, Express, and PostgreSQL (via Prisma ORM). It features JWT authentication and Role-Based Access Control (RBAC) for readers, writers, and administrators.

🚀 Tech Stack
Component	Role	Notes
Backend	Node.js (Express)	High performance, non-blocking I/O.
Database	PostgreSQL	Robust relational database.
ORM	Prisma	Type-safe database access and migrations.
Auth	JWT + bcrypt	Secure authentication and token-based access.
Access	RBAC	Role segregation (READER, WRITER, ADMIN).
Documentation	Swagger UI Express	Interactive API documentation.

Export to Sheets
⚙️ Setup and Installation
1. Prerequisites
Ensure you have the following installed:

Node.js (v18+)

PostgreSQL (Running locally or via Docker on port 5432)

npm

2. Project Setup
Bash

# Clone the repository (or navigate to your existing project folder)
cd story-backend

# Install all dependencies
npm install
3. Database Configuration
Create a file named .env in the project root and add your database connection string and secrets.

Code snippet

# --- Database Connection ---
# Use the credentials verified from PgAdmin/Postgres installation
DATABASE_URL="postgresql://postgres:YOUR_ACTUAL_PASSWORD_HERE@localhost:5432/postgres?schema=public"

# --- Security ---
JWT_SECRET="YOUR_VERY_STRONG_AND_LONG_SECRET_HERE" 

# --- Server ---
PORT=4000
BASE_URL="http://localhost:4000"
4. Database Migration
Run Prisma commands to connect to the database, apply the schema, and generate the client files.

Bash

# 1. Apply schema and create tables
npx prisma migrate dev --name init

# 2. Generate the Prisma client for Node.js
npx prisma generate
5. Run the Server
Start the application in development mode using nodemon.

Bash

npm run dev
The server should start on http://localhost:4000.

🎯 Key Architecture & Roles
Module	Purpose	Access Control
Auth	User registration and login.	Public
Stories	CRUD operations for story content.	READER: Read published stories. WRITER/ADMIN: Create, Edit, Delete.
Play	Submitting answers and scoring.	Authenticated READER
Leaderboard	Ranking users by totalPoints.	Public
Uploads	Storing image files (local development).	Authenticated

Export to Sheets
🖥️ API Endpoints Reference
All endpoints are prefixed with /api.

1. Documentation
Method	Endpoint	Description	Notes
GET	/api-docs	Interactive Swagger UI documentation.	Test all endpoints here.

Export to Sheets
2. Authentication
Method	Endpoint	Description	Payload
POST	/api/auth/register	Create a new user.	{ email, password, name, role (optional) }
POST	/api/auth/login	Log in and receive a JWT token.	{ email, password }

Export to Sheets
3. Stories (CRUD)
Method	Endpoint	Description	Roles
GET	/api/stories	List all published stories (public).	Public
GET	/api/stories/:id	Fetch story text/metadata for playing (No answers).	Public
POST	/api/stories	Create a new story draft.	WRITER/ADMIN
PUT	/api/stories/:id	Update story content or status (e.g., published: true).	WRITER/ADMIN
DELETE	/api/stories/:id	Delete a story.	WRITER/ADMIN

Export to Sheets
4. Gameplay & Scoring
Method	Endpoint	Description	Roles
POST	/api/play/submit	Submit answers for a story.	Authenticated (READER)
Payload		{ storyId, userAnswers: { "word": "answer", ... } }	
Returns		{ score, totalPossible, details }	

Export to Sheets
5. Leaderboard & Utilities
Method	Endpoint	Description	Roles
GET	/api/leaderboard	Get the top 20 users by total points.	Public
POST	/api/uploads/image	Upload an image file.	Authenticated

Export to Sheets
🔑 Security Notes
Password Hashing: Passwords are stored as hashes using bcrypt (10 rounds).

JWT Security: All protected routes require a JWT in the Authorization: Bearer <token> header.

Data Protection: The critical correctAnswers field is never exposed by the /api/stories/:id endpoint; it is only accessed on the server for grading.

RBAC: The requireRole() middleware enforces permissions (e.g., only writers can create stories).

🛠️ Testing Your API
Start the server (npm run dev).

Navigate to the Swagger Documentation: http://localhost:4000/api-docs

Use the Swagger UI to Register and Login.

Copy the token and click the Authorize button (use Bearer <token>) to unlock secured endpoints for testing stories and submitting answers.