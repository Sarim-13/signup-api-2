# MERN Stack Authentication System

A complete, production-ready authentication system built with React.js frontend and Node.js/Express.js backend, using Supabase as the database.

## 🚀 Features

### Frontend (React.js)
- **Signup Page** - Full Name, Email, Password validation
- **Login Page** - Email and Password authentication
- **Dashboard** - Protected route showing user profile
- **Form Validation** - Real-time validation with error messages
- **Responsive Design** - Works on all device sizes
- **JWT Authentication** - Secure HTTP-only cookies
- **Loading States** - Professional loading indicators
- **Error Handling** - User-friendly error messages

### Backend (Node.js + Express.js)
- **RESTful APIs** - Complete CRUD operations
- **JWT Authentication** - Secure token-based auth with expiry
- **Password Hashing** - bcrypt with salt rounds
- **Protected Routes** - Middleware for authentication
- **Rate Limiting** - Prevent abuse and DDoS attacks
- **CORS Setup** - Secure cross-origin requests
- **Security Headers** - Helmet.js for security
- **Error Handling** - Comprehensive error responses

### Database (Supabase/PostgreSQL)
- **User Model** - id, fullName, email, password, timestamps
- **Unique Constraints** - Prevent duplicate emails
- **Row Level Security** - Database-level security
- **Indexes** - Optimized for performance

## 🛠️ Installation & Setup

### 1. Install Dependencies

```bash
# Install all dependencies (frontend + backend)
npm install
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRES_IN=1h
NODE_ENV=development
PORT=5000
```

### 3. Database Setup (Supabase)

1. **Connect to Supabase**: Click the "Connect to Supabase" button in the top right
2. **Create Database Tables**: The migration file will create the users table automatically
3. **Environment Variables**: Supabase connection details will be added to your .env file

### 4. Start Development Servers

```bash
# Start backend server (Terminal 1)
npm run server:dev

# Start frontend development server (Terminal 2)  
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## 📡 API Endpoints

### Authentication Routes

#### POST /api/auth/signup
Register a new user account.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com", 
  "password": "securepassword123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully!",
  "user": {
    "id": "uuid-here",
    "fullName": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Email already exists. Please use a different email."
}
```

#### POST /api/auth/login
Authenticate user and create session.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful!",
  "user": {
    "id": "uuid-here", 
    "fullName": "John Doe",
    "email": "john@example.com"
  }
}
```

#### GET /api/auth/user
Get logged-in user details (requires authentication).

**Headers:**
```
Cookie: authToken=jwt_token_here
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid-here",
    "fullName": "John Doe", 
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### POST /api/auth/logout
Logout user and clear session.

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully!"
}
```

## 🔒 Security Features

### Backend Security
- **Password Hashing**: bcrypt with 12 salt rounds
- **JWT Tokens**: Secure tokens with 1-hour expiry
- **HTTP-Only Cookies**: Prevents XSS attacks
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Helmet.js**: Security headers protection
- **Input Validation**: Server-side validation for all inputs
- **CORS Protection**: Restricted to specific origins

### Frontend Security  
- **Input Sanitization**: Prevents injection attacks
- **Form Validation**: Client-side validation with server confirmation
- **Secure Routing**: Protected routes require authentication
- **Token Management**: Automatic token handling with axios interceptors

## 📁 Project Structure

```
mern-auth-system/
├── server/
│   ├── config/
│   │   └── database.js          # Supabase connection
│   ├── controllers/
│   │   └── authController.js    # Authentication logic
│   ├── middleware/
│   │   └── auth.js             # JWT middleware
│   ├── models/
│   │   └── User.js             # User model with Supabase
│   ├── routes/
│   │   └── authRoutes.js       # API routes
│   └── server.js               # Express server setup
├── src/
│   ├── components/
│   │   ├── Alert.jsx           # Reusable alert component
│   │   ├── LoadingSpinner.jsx  # Loading component
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── contexts/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── pages/
│   │   ├── Dashboard.jsx       # Protected dashboard
│   │   ├── Login.jsx          # Login page
│   │   └── Signup.jsx         # Registration page
│   ├── services/
│   │   └── api.js             # Axios configuration
│   └── App.tsx                # Main app component
├── supabase/
│   └── migrations/
│       └── create_users_table.sql  # Database schema
├── .env.example               # Environment template
└── README.md                 # This file
```

## 🚀 Production Deployment

### Environment Variables for Production
```bash
NODE_ENV=production
JWT_SECRET=extremely_secure_secret_key_minimum_32_characters
SUPABASE_URL=your_production_supabase_url
SUPABASE_ANON_KEY=your_production_supabase_key
```

### Security Checklist for Production
- [ ] Change JWT_SECRET to a strong, unique value
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for your production domain
- [ ] Enable HTTPS/SSL certificates
- [ ] Set up proper database backups
- [ ] Configure monitoring and logging
- [ ] Review and test all security policies

## 🧪 Testing the Application

### Manual Testing Flow
1. **Registration**: Visit /signup and create a new account
2. **Login**: Visit /login with your credentials  
3. **Dashboard**: Verify redirect to protected dashboard
4. **Logout**: Test logout functionality
5. **Protection**: Try accessing /dashboard without login

### API Testing with curl
```bash
# Test signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test User","email":"test@example.com","password":"password123"}'

# Test login  
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"test@example.com","password":"password123"}'

# Test protected route
curl -X GET http://localhost:5000/api/auth/user \
  -b cookies.txt
```

## 🔧 Customization & Extensions

### Adding New Features
- **Forgot Password**: Implement password reset via email
- **Email Verification**: Add email confirmation flow
- **Profile Updates**: Allow users to update their information
- **Social Login**: Integrate Google/GitHub OAuth
- **2FA**: Add two-factor authentication
- **Admin Panel**: Create admin user management

### Database Extensions
- **User Roles**: Add role-based access control
- **User Profiles**: Extended user information
- **Activity Logs**: Track user actions
- **Sessions**: Store active user sessions

## 🐛 Troubleshooting

### Common Issues

**"Cannot connect to database"**
- Ensure Supabase is connected via the UI button
- Check .env file has correct Supabase credentials

**"CORS error"**  
- Verify frontend URL in server CORS configuration
- Check if both servers are running on correct ports

**"JWT token invalid"**
- Clear browser cookies and login again
- Verify JWT_SECRET is consistent between restarts

**"Email already exists"**
- Use a different email address
- Check database for existing user records

### Getting Help
- Check the browser console for detailed error messages
- Review server logs for backend issues
- Verify all environment variables are set correctly

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.