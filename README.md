# Volunteer Application System (MERN Stack)
This is a full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to register as volunteers, and provides an admin dashboard to view, approve, reject, or delete applications.

# Features
    - Volunteer registration form
    - Admin login with protected dashboard
    - Admin can approve or reject applications
    - Admin can delete any application
    - Navigation bar for easy routing between pages
    - Clean and user-friendly UI

# Tech Stack
    - Frontend: React.js
    - Backend: Node.js, Express.js
    - Database: MongoDB (with Mongoose)
    - Styling: CSS (inline + external)
    - HTTP Requests: Axios

# Setup Instructions
    1. Clone the repository
        - git clone https://github.com/shinde-shraddha/volunteer_app.git
        - cd volunteer_app
        
    2. Setup backend
        - cd server
        - npm install
        - npm start

    3. Setup frontend
        - cd client
        - npm install
        - npm start

    4. Open the app
        - Go to: http://localhost:3000

# Admin Credentials
    Username :- admin
    password :- admin123

# Future Improvements
    - Email notifications to applicants
    - Filter applications by status (Approved/Rejected/Pending)

# Author
    - Name: Shraddha Atul Shinde
    - GitHub: shinde-shraddha

# Connection String
    MONGO_URI=MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/<your-database>?retryWrites=true&w=majority
     
    add this same link in the .env file for that first create a .env file in the client folder
    and paste the conntection string in MONGO_URI variable with changing username and password.

# Images
    1. Home page
        volunteer-app\HomePage.png
    
    2. Register as a volunteer
        volunteer-app\Volunteer_Registration.png

    3. Admin Login
        volunteer-app\Admin_Login.png
    
    4. Admin Dashboard
        volunteer-app\Admin_Dashboard.png