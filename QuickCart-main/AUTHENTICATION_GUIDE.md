# 🔐 Custom Authentication System - Beginner's Guide

Welcome! This guide will help you understand how the custom authentication system works in your QuickCart e-commerce application. It replaces Clerk with a manual authentication system that you have full control over.

---

## 📋 Table of Contents

1. [What is Authentication?](#what-is-authentication)
2. [System Overview](#system-overview)
3. [File Structure](#file-structure)
4. [How It Works](#how-it-works)
5. [Step-by-Step User Flow](#step-by-step-user-flow)
6. [Code Explanation](#code-explanation)
7. [Testing Your Authentication](#testing-your-authentication)
8. [Common Issues & Solutions](#common-issues--solutions)
9. [Security Best Practices](#security-best-practices)

---

## 🤔 What is Authentication?

**Authentication** is the process of verifying who a user is. When someone signs up or logs in to your website, the system:

1. **Signup**: Creates a new account and stores user information
2. **Login**: Verifies the user's credentials (email and password)
3. **Session Management**: Keeps the user logged in as they navigate your site
4. **Logout**: Ends the user's session

---

## 🏗️ System Overview

Your authentication system uses these technologies:

- **bcryptjs**: Hashes passwords so they're never stored in plain text
- **jose**: Creates and verifies JWT (JSON Web Tokens) for secure sessions
- **MongoDB**: Stores user data
- **HTTP-only Cookies**: Stores the authentication token securely in the browser

### Why JWT Tokens?

JWT (JSON Web Token) is like a digital badge that proves a user is logged in. It contains:
- User ID
- Email
- Name
- Expiration date (7 days)

This token is stored in a secure cookie that JavaScript cannot access (preventing XSS attacks).

---

## 📁 File Structure

```
QuickCart-main/
├── app/
│   ├── login/
│   │   └── page.jsx              # Login page UI
│   ├── signup/
│   │   └── page.jsx              # Signup page UI
│   └── api/
│       └── auth/
│           ├── signup/
│           │   └── route.js      # Signup API endpoint
│           ├── login/
│           │   └── route.js      # Login API endpoint
│           ├── logout/
│           │   └── route.js      # Logout API endpoint
│           └── user/
│               └── route.js      # Get current user API endpoint
├── lib/
│   └── auth.js                   # Authentication utility functions
├── models/
│   └── User.js                   # User database model
├── context/
│   └── AppContext.jsx            # Global state management
└── components/
    └── Navbar.jsx                # Navigation with auth UI
```

---

## ⚙️ How It Works

### 1. **User Signup Process**

```
User fills form → Frontend validates → API receives data → 
Check if email exists → Hash password → Save to DB → 
Create JWT token → Set cookie → Redirect to home
```

### 2. **User Login Process**

```
User enters credentials → Frontend sends to API → 
Find user by email → Compare password → 
Create JWT token → Set cookie → Redirect to home
```

### 3. **Session Verification**

```
Page loads → Frontend calls /api/auth/user → 
Server reads cookie → Verify JWT token → 
Return user data → Update UI
```

### 4. **Logout Process**

```
User clicks logout → Call /api/auth/logout → 
Clear cookie → Clear user state → Redirect to home
```

---

## 🚶 Step-by-Step User Flow

### Scenario 1: New User Signs Up

1. **User visits** `/signup`
2. **Fills form** with name, email, and password
3. **Clicks** "Create Account"
4. **Frontend validates**:
   - All fields are filled
   - Email format is correct
   - Password is at least 6 characters
   - Passwords match
5. **API receives request** at `/api/auth/signup`
6. **Server checks** if email already exists
7. **Password is hashed** using bcrypt (one-way encryption)
8. **User saved** to MongoDB database
9. **JWT token created** with user info
10. **Cookie set** in browser with token
11. **User redirected** to home page (now logged in!)

### Scenario 2: Existing User Logs In

1. **User visits** `/login`
2. **Enters** email and password
3. **API receives request** at `/api/auth/login`
4. **Server finds user** by email
5. **Password compared** with hashed version in database
6. **If correct**: JWT token created and cookie set
7. **User redirected** to home page

### Scenario 3: User Navigates Website While Logged In

1. **Page loads** or refreshes
2. **AppContext calls** `/api/auth/user` automatically
3. **Server reads** the auth-token cookie
4. **Verifies** the JWT token
5. **Returns user data** (id, name, email, etc.)
6. **Navbar displays** user avatar and dropdown menu

---

## 💻 Code Explanation

### 1. Password Hashing (`lib/auth.js`)

```javascript
export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}
```

**What this does:**
- Takes a plain text password (e.g., "password123")
- Adds a random "salt" (extra characters)
- Hashes it into an unreadable string (e.g., "$2a$10$KIX...")
- Even if two users have the same password, hashes will be different!

### 2. JWT Token Creation (`lib/auth.js`)

```javascript
export async function createToken(user) {
  const token = await new SignJWT({
    userId: user._id.toString(),
    email: user.email,
    name: user.name
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
  
  return token;
}
```

**What this does:**
- Creates a token containing user info
- Signs it with a secret key (like a signature)
- Sets it to expire in 7 days
- Returns a long encrypted string

### 3. Signup API (`app/api/auth/signup/route.js`)

```javascript
export async function POST(request) {
  const { name, email, password } = await request.json();
  
  // Validate input
  if (!name || !email || !password) {
    return NextResponse.json(
      { success: false, message: 'All fields are required' },
      { status: 400 }
    );
  }
  
  // Check if user exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return NextResponse.json(
      { success: false, message: 'Email already registered' },
      { status: 400 }
    );
  }
  
  // Hash password and create user
  const hashedPassword = await hashPassword(password);
  const user = await User.create({
    name, email, password: hashedPassword
  });
  
  // Create token and set cookie
  const token = await createToken(user);
  response.cookies.set('auth-token', token, {
    httpOnly: true,  // JavaScript cannot access this cookie
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7  // 7 days
  });
  
  return response;
}
```

### 4. AppContext (`context/AppContext.jsx`)

```javascript
const fetchUser = async () => {
  try {
    const response = await fetch('/api/auth/user');
    const data = await response.json();
    
    if (data.success) {
      setUser(data.user);
    } else {
      setUser(null);
    }
  } catch (error) {
    setUser(null);
  }
};

useEffect(() => {
  fetchUser();
}, []);
```

**What this does:**
- Runs when the app loads
- Checks if user is logged in
- Updates the `user` state
- All components can access this through `useAppContext()`

### 5. Navbar Component (`components/Navbar.jsx`)

```javascript
const { user, logout } = useAppContext();

{user ? (
  <div className="relative">
    {/* Show user avatar and dropdown */}
    <button onClick={() => setShowDropdown(!showDropdown)}>
      <div className="w-8 h-8 rounded-full">
        {user.name?.charAt(0).toUpperCase()}
      </div>
    </button>
    
    {showDropdown && (
      <div className="dropdown">
        <button onClick={logout}>Logout</button>
      </div>
    )}
  </div>
) : (
  <Link href="/login">Account</Link>
)}
```

**What this does:**
- Checks if `user` exists
- If yes: Shows avatar with dropdown menu
- If no: Shows "Account" link to login page

---

## 🧪 Testing Your Authentication

### Step 1: Start Your Development Server

```bash
cd /Users/saru/Downloads/Personal/My-Projects/Quick-Card/Quick-Card/QuickCart-main
npm run dev
```

Your app will run at: `http://localhost:3000`

### Step 2: Create a Test Account

1. Open your browser to `http://localhost:3000/signup`
2. Fill in the form:
   - **Name**: Test User
   - **Email**: test@example.com
   - **Password**: password123
   - **Confirm Password**: password123
3. Click "Create Account"
4. You should be redirected to the home page, logged in!

### Step 3: Check If You're Logged In

- Look at the navbar - you should see your avatar with your initial
- Click on it - a dropdown should appear with "Cart", "My Orders", and "Logout"

### Step 4: Test Logout

1. Click the "Logout" button in the dropdown
2. You should be logged out and see "Account" link instead of your avatar

### Step 5: Test Login

1. Go to `http://localhost:3000/login`
2. Enter your credentials:
   - **Email**: test@example.com
   - **Password**: password123
3. Click "Sign In"
4. You should be logged in again!

### Step 6: Check Database (Optional)

If you want to see your user in the database:

1. Open MongoDB Compass or MongoDB Atlas
2. Connect to your database
3. Find the `users` collection
4. You'll see your user with a hashed password

---

## 🐛 Common Issues & Solutions

### Issue 1: "Email already registered"

**Cause**: You're trying to sign up with an email that already exists.

**Solution**: Either:
- Use a different email address
- Delete the existing user from the database
- Use the login page instead

### Issue 2: "Not authenticated" or user not logged in

**Cause**: The cookie might not be set or has expired.

**Solution**:
1. Clear your browser cookies
2. Try logging in again
3. Check if your MongoDB connection is working

### Issue 3: "Server error. Please try again."

**Cause**: Database connection issue or server error.

**Solution**:
1. Check your `.env` file has the correct `MONGODB_URI`
2. Make sure MongoDB is running
3. Check the terminal for error messages

### Issue 4: Page shows "Account" link but I'm logged in

**Cause**: The `fetchUser` function might be failing.

**Solution**:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for errors
4. Check Network tab for failed `/api/auth/user` request

### Issue 5: Password not secure enough

**Cause**: Password is less than 6 characters.

**Solution**:
- Use a password with at least 6 characters
- Consider adding more requirements (uppercase, numbers, symbols)

---

## 🔒 Security Best Practices

### 1. Environment Variables

Create a `.env.local` file:

```bash
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_random_string_here_make_it_long_and_random
NEXT_PUBLIC_CURRENCY=$
```

**Important**: 
- Never commit `.env.local` to Git
- Use a strong, random JWT_SECRET (at least 32 characters)
- Change the default JWT_SECRET in production!

### 2. Password Requirements

Current requirements:
- Minimum 6 characters

You can add more in `app/signup/page.jsx`:
```javascript
// Add more validation
if (formData.password.length < 8) {
  toast.error('Password must be at least 8 characters');
  return;
}

if (!/[A-Z]/.test(formData.password)) {
  toast.error('Password must contain an uppercase letter');
  return;
}
```

### 3. HTTPS in Production

When deploying:
- Always use HTTPS (SSL certificate)
- The `secure` flag in cookies will be automatically enabled
- This prevents token theft over insecure connections

### 4. Rate Limiting

Consider adding rate limiting to prevent brute force attacks:
- Limit login attempts per IP
- Use packages like `express-rate-limit` or `rate-limiter-flexible`

### 5. Password Reset

You'll want to add:
- "Forgot Password" functionality
- Email verification on signup
- Two-factor authentication (advanced)

---

## 🎓 Learning Resources

### Understanding JWT
- [jwt.io](https://jwt.io/) - Decode and learn about JWT tokens
- Visual guide: Put your token here to see what's inside!

### Understanding Bcrypt
- Password hashing is one-way (cannot be reversed)
- Each hash is unique even for the same password
- Takes time to compute (prevents brute force attacks)

### Next.js API Routes
- Routes in `/app/api/` folder automatically become API endpoints
- `route.js` files export HTTP method functions (GET, POST, etc.)
- `NextResponse` is used to send responses

### React Context
- Provides global state across your app
- No need to pass props through every component
- Use `useAppContext()` hook to access user data anywhere

---

## 📝 Next Steps

### Immediate Tasks:
1. ✅ Test signup and login functionality
2. ✅ Customize the login/signup page design
3. ✅ Add your logo and branding

### Future Enhancements:
1. **Email Verification**: Send verification email on signup
2. **Password Reset**: Allow users to reset forgotten passwords
3. **Profile Page**: Let users update their information
4. **Social Login**: Add Google/Facebook login (OAuth)
5. **Remember Me**: Extend cookie expiration
6. **Admin Panel**: Differentiate between regular users and admins

---

## 🆘 Getting Help

If you run into issues:

1. **Check the Console**: Open DevTools (F12) and look for errors
2. **Check Network Tab**: See if API calls are failing
3. **Check Database**: Verify data is being saved correctly
4. **Read Error Messages**: They usually tell you what's wrong!

---

## 🎉 Congratulations!

You now have a fully functional authentication system! You understand:
- How passwords are securely stored
- How JWT tokens keep users logged in
- How cookies maintain sessions
- How the entire authentication flow works

Keep learning and building! 🚀

---

**Created**: November 2025  
**Version**: 1.0  
**Project**: QuickCart E-Commerce
