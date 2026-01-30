# Full Stack Real Estate Landing Page with Admin Panel
Open [http://localhost:3000](http://localhost:3000) to view it in your browser and also in another terminal run the bakend by opening a new terminal and using [cd backend] command to nviagte to backend folder and then run the command #npm install followed by #npm start
# Make sure the backend is run first !!!! later Frontend
## Overview
This project is a full-stack web application consisting of:

1. A public landing page  
2. An admin panel (API based) to manage projects and clients  
3. Contact form and newsletter subscription storage  

The landing page dynamically fetches project and client data from the backend and displays them in styled cards similar to the given reference design.

All data is stored in MongoDB Atlas and accessed through a Node.js + Express backend API.

---

## Tech Stack

### Frontend
- React.js (Create React App)
- HTML5, CSS3
- Fetch API for HTTP requests

### Backend
- Node.js
- Express.js (REST API)
- Mongoose (MongoDB ODM)

### Database
- MongoDB Atlas (cloud database)

### Tools Used
- VS Code
- Hoppscotch / Postman (API testing)
- Git & GitHub (version control)

---

## Features Implemented

### Landing Page
- Navigation bar
- Hero section with background image and consultation form
- “Our Projects” section  
  - Fetches projects from backend
  - Displays image, name, description and dummy **Read More** button
- “Happy Clients” section  
  - Fetches clients from backend
  - Displays client image, description, name and designation
- Newsletter subscription form (saves email to backend)

### Contact Form
- Takes Full Name, Email, Mobile, City
- Sends data to backend and stores in database

### Admin Functionalities (via API)
- Add new project
- Add new client
- View stored contact form submissions
- View subscribed email addresses

(Projects and clients are added using POST APIs tested via Hoppscotch/Postman.)

---

## API Endpoints

### Projects
- `GET /api/projects` → get all projects  
- `POST /api/projects` → add a project

### Clients
- `GET /api/clients` → get all clients  
- `POST /api/clients` → add a client

### Contact Form
- `POST /api/contact` → save contact request  
- `GET /api/contact` → view all contact requests

### Newsletter
- `POST /api/subscribe` → save subscriber email  
- `GET /api/subscribe` → view subscribers

---




