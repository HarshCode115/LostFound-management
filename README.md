# Lost & Found Item Management System

A comprehensive web-based Lost & Found Item Management System for college campuses built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

### User Authentication
- User registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Secure logout functionality

### Item Management
- Report lost and found items
- View all reported items
- Search items by name, category, or description
- Update and delete own entries
- Filter items by type (Lost/Found)
- Status tracking (Open/Resolved)

### User Interface
- Responsive design with Bootstrap
- Modern and intuitive dashboard
- Real-time search functionality
- Item statistics and analytics

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - Object Data Modeling (ODM)
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Bootstrap** - CSS framework
- **Context API** - State management

## Project Structure

```
Lostfound management/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Item.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── items.js
│   ├── middleware/
│   │   └── auth.js
│   ├── package.json
│   ├── server.js
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── ItemForm.js
│   │   │   ├── ItemList.js
│   │   │   └── SearchBar.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running)
- Git

### 1. Clone the repository
```bash
git clone <repository-url>
cd Lostfound-management
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/lostfound
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

### 4. Frontend Setup
```bash
cd ../frontend
npm install
```

### 5. Start the Application

#### Backend Server
```bash
cd backend
npm run dev
```

#### Frontend Server
```bash
cd frontend
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Items
- `POST /api/items` - Add a new item
- `GET /api/items` - Get all items
- `GET /api/items/:id` - Get item by ID
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item
- `GET /api/items/search?name=xyz&category=abc&type=Lost` - Search items

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date
}
```

### Item Model
```javascript
{
  itemName: String,
  description: String,
  type: String (Lost/Found),
  location: String,
  date: Date,
  contactInfo: String,
  category: String,
  reportedBy: ObjectId (ref: User),
  status: String (Open/Resolved),
  createdAt: Date
}
```

## Deployment

### GitHub Deployment
1. Create a new repository on GitHub
2. Push the code to the repository:
```bash
git add .
git commit -m "Initial commit"
git remote add origin <github-repository-url>
git push -u origin main
```

### Render Deployment

#### Backend Deployment
1. Go to Render Dashboard
2. Create a new Web Service
3. Connect your GitHub repository
4. Configure:
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Environment Variables: Add all variables from `.env` file

#### Frontend Deployment
1. Create another Web Service for frontend
2. Configure:
   - Build Command: `cd frontend && npm install && npm run build`
   - Start Command: `cd frontend && serve -s build`
   - Environment Variables: Set `REACT_APP_API_URL` to your backend URL

## Usage

1. **Register**: Create a new account with your email and password
2. **Login**: Sign in with your credentials
3. **Dashboard**: View all reported items and statistics
4. **Report Item**: Click "Report New Item" to add lost or found items
5. **Search**: Use the search bar to find specific items
6. **Manage**: Edit or delete your own reported items
7. **Logout**: Securely logout when done

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Input validation and sanitization
- CORS configuration

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For any issues or questions, please create an issue in the GitHub repository.
