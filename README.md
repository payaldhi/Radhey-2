# MERN To-Do App Backend

## Overview
This is the backend for a MERN (MongoDB, Express, React, Node.js) To-Do application. It provides RESTful API endpoints for managing to-do items, including creating, reading, updating, and deleting tasks. The application uses JWT for authentication and Cloudinary for image storage.

## Getting Started

### Prerequisites
- Node.js installed on your machine
- MongoDB database (either local or hosted)
- Cloudinary account for image storage

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/mern-todo-app.git
   ```

2. Navigate to the backend directory:
   ```
   cd mern-todo-app/backend
   ```

3. Install the necessary dependencies:
   ```
   npm install
   ```

### Environment Variables
Create a `.env` file in the `backend` folder with the following template:

```
MONGO_URI=your_mongo_uri_here
JWT_SECRET=your_jwt_secret_here
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name_here
CLOUDINARY_API_KEY=your_cloudinary_api_key_here
CLOUDINARY_API_SECRET=your_cloudinary_api_secret_here
```

Replace the placeholders with your actual values.

### Running the Application

1. Start the backend server:
   ```
   npm start
   ```

2. The server will run on the specified port (default is usually 5000). You can access the API at `http://localhost:5000`.

### API Endpoints
- **GET /api/todos**: Retrieve all to-do items
- **POST /api/todos**: Create a new to-do item
- **PUT /api/todos/:id**: Update a to-do item by ID
- **DELETE /api/todos/:id**: Delete a to-do item by ID

### License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Acknowledgments
- Thanks to the open-source community for the libraries and tools that made this project possible.