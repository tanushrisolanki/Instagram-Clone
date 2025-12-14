**Instagram Clone (MERN Stack) : **

A social media application built with the MERN stack (MongoDB, Express, React, Node.js) designed to mimic the core features of Instagram, including user authentication, posting, liking, commenting, and user profiles.

🌟 Features User 

Authentication: Sign up, sign in, and authenticated routes using JWT (JSON Web Tokens).
User Profiles: View your profile, follower/following count, and posts.
Post Management: Create, view (home feed/personal posts), like/unlike, and comment on posts.
Responsive Design: PWA-ready for a seamless experience across desktop and mobile devices.

⚙️ Technologies Used

Backend(Node.js & Express) - Runtime environment and web framework for the REST API.
Database(MongoDB) - NoSQL database with an ODM for schema-based modeling.
Authentication(JWT & Bcrypt) - Token-based security and password hashing.
Frontend(React.js) - Library for building the user interface.

🚀 Setup and Installation

Follow these steps to set up and run the project locally.

1. Prerequisites:Ensure you have the following installed on your system:
Node.js: Version 14+ recommended.
npm (comes with Node.js).
MongoDB Instance: Either a local instance or a cloud-hosted MongoDB Atlas cluster.
SendGrid Account (Optional): If you implement email functionality.

2. Environment Variables (.env):You need to create separate configuration files for the backend and frontend. 

A. Backend Configuration:Create a file named .env inside the backend folder:

# MongoDB Connection String (Replace with your Atlas or local URI)
MONGO_URI="mongodb+srv://<USER>:<PASSWORD>@<CLUSTER_URL>/instagram-db?retryWrites=true&w=majority"

# JWT Secret Key (Generate a long, random string.)
JWT_SECRET_KEY="YOUR_LONG_COMPLEX_RANDOM_SECRET"

# Backend Port
PORT=5000

B. Frontend Configuration:Create a file named .env inside the frontend folder:

REACT_APP_BASE_URL="http://localhost:5000/" 

3. Running the Application :You need two separate terminal windows for the frontend and backend.

A. Backend Setup 
Navigate to the backend folder:cd backend
Install dependencies:npm install
Start the Server:npm start

B. Frontend Setup 
Navigate to the frontend folder:cd frontend
Install dependencies:npm install
Start the Client:npm start
