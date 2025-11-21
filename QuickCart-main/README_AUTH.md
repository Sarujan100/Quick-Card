# 🚀 QuickCart - Custom Authentication System

## 📌 Overview

This QuickCart e-commerce application now features a **custom-built authentication system** replacing Clerk. It provides secure user signup, login, and session management using JWT tokens and bcrypt password hashing.

---

## ✨ Features

- ✅ **User Signup** - Create new accounts with name, email, and password
- ✅ **User Login** - Secure authentication with hashed passwords
- ✅ **Session Management** - JWT tokens stored in HTTP-only cookies
- ✅ **Auto Login** - Stay logged in across page refreshes (7 days)
- ✅ **User Dropdown Menu** - Access cart, orders, and logout
- ✅ **Responsive Design** - Works on all devices
- ✅ **Secure** - Bcrypt hashing, HTTP-only cookies, JWT tokens
- ✅ **MongoDB Integration** - Persistent user data storage

---

## 🎯 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create or update `.env` file:

```bash
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_random_string_at_least_32_characters
NEXT_PUBLIC_CURRENCY=$
```

**⚠️ Important**: Change `JWT_SECRET` to a strong random string!

### 3. Start Development Server

```bash
npm run dev
```

### 4. Test Authentication

1. Open `http://localhost:3000/signup`
2. Create an account
3. You'll be automatically logged in!
4. Test logout and login functionality

---

## 📁 Documentation

We've created comprehensive documentation to help you understand and use the system:

### 🎓 For Beginners

- **[AUTHENTICATION_GUIDE.md](./AUTHENTICATION_GUIDE.md)** - Complete beginner's guide
  - What authentication is
  - How the system works
  - Step-by-step explanations
  - Troubleshooting tips
  - Security best practices

### 🏗️ Technical Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - System architecture diagrams
  - Visual flow diagrams
  - Component relationships
  - Data flow explanations
  - Security layers

### ✅ Implementation Details

- **[SUMMARY.md](./SUMMARY.md)** - What was implemented
  - Complete feature list
  - Files created/modified
  - Key features
  - Future enhancements

### 📋 Testing & Verification

- **[CHECKLIST.md](./CHECKLIST.md)** - Testing checklist
  - Pre-launch checklist
  - Testing procedures
  - Security verification
  - Production readiness

### 🚀 Quick Reference

- **[SETUP.md](./SETUP.md)** - Quick setup guide
  - Installation steps
  - Configuration
  - Quick start commands

---

## 🔐 Technology Stack

- **Framework**: Next.js 15 with App Router
- **Authentication**: Custom JWT-based system
- **Password Hashing**: bcryptjs
- **Token Management**: jose (Next.js 15 compatible)
- **Database**: MongoDB with Mongoose
- **Styling**: Tailwind CSS
- **State Management**: React Context API

---

## 📦 Project Structure

```
QuickCart-main/
├── app/
│   ├── login/page.jsx              # Login page
│   ├── signup/page.jsx             # Signup page
│   └── api/auth/
│       ├── signup/route.js         # Signup API endpoint
│       ├── login/route.js          # Login API endpoint
│       ├── logout/route.js         # Logout API endpoint
│       └── user/route.js           # Get user API endpoint
│
├── lib/
│   └── auth.js                     # Authentication utilities
│
├── models/
│   └── User.js                     # User database model
│
├── context/
│   └── AppContext.jsx              # Global state management
│
├── components/
│   └── Navbar.jsx                  # Navigation with auth UI
│
├── AUTHENTICATION_GUIDE.md         # 📖 Complete guide
├── ARCHITECTURE.md                 # 🏗️ System architecture
├── SUMMARY.md                      # 📋 Implementation summary
├── CHECKLIST.md                    # ✅ Testing checklist
└── SETUP.md                        # 🚀 Quick setup guide
```

---

## 🔒 Security Features

1. **Password Hashing** - Passwords never stored in plain text
2. **HTTP-Only Cookies** - JavaScript cannot access auth tokens
3. **JWT Tokens** - Signed with secret key, expire after 7 days
4. **HTTPS** - Secure flag enabled in production
5. **SameSite Policy** - Protection against CSRF attacks
6. **Input Validation** - Both client and server-side
7. **Email Uniqueness** - Prevents duplicate accounts

---

## 🎨 User Interface

### Login Page
- Clean, minimal design
- Email and password fields
- Link to signup page
- Error handling with toast notifications

### Signup Page
- Name, email, password, confirm password
- Real-time validation
- Password strength requirements
- Link to login page

### Navigation
- User avatar with dropdown (when logged in)
- "Account" link (when logged out)
- Dropdown menu: Cart, My Orders, Logout
- Responsive mobile menu

---

## 🔄 User Flow

### New User
```
Signup → Create Account → Auto Login → Home Page (Logged In)
```

### Returning User
```
Login → Enter Credentials → Verify → Home Page (Logged In)
```

### Session
```
Visit Site → Check Cookie → Verify Token → Load User Data → Stay Logged In
```

### Logout
```
Click Logout → Clear Cookie → Clear State → Home Page (Logged Out)
```

---

## 🧪 Testing

Run the development server and test:

```bash
npm run dev
```

1. **Signup**: Create a new account at `/signup`
2. **Login**: Login at `/login`
3. **Session**: Refresh page, should stay logged in
4. **Logout**: Click logout from dropdown
5. **Validation**: Try invalid inputs to test error handling

See [CHECKLIST.md](./CHECKLIST.md) for comprehensive testing guide.

---

## 🐛 Troubleshooting

### Issue: Can't login or signup
- Check MongoDB connection in `.env`
- Verify JWT_SECRET is set
- Check browser console for errors
- Look at terminal for server errors

### Issue: User not staying logged in
- Check if cookie is being set (DevTools > Application > Cookies)
- Verify JWT_SECRET hasn't changed
- Clear cookies and try again

### Issue: "Email already registered"
- User exists in database
- Use different email or login instead
- Or delete user from MongoDB

See [AUTHENTICATION_GUIDE.md](./AUTHENTICATION_GUIDE.md) for more troubleshooting.

---

## 📚 Learn More

### Understanding the Code

Each file has detailed comments explaining:
- What the code does
- Why it's needed
- How it works

### Key Concepts

- **JWT (JSON Web Token)**: Digital badge proving user is authenticated
- **Bcrypt**: One-way password hashing algorithm
- **HTTP-Only Cookies**: Cookies JavaScript can't access
- **Session**: Period of time user stays logged in

### Resources

- [jwt.io](https://jwt.io/) - Decode and learn about JWT
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

## 🚀 Next Steps

### Immediate
1. ✅ Set up environment variables
2. ✅ Test authentication flow
3. ✅ Customize design if needed
4. ✅ Read documentation

### Future Enhancements
- [ ] Email verification on signup
- [ ] Password reset functionality
- [ ] "Remember me" option
- [ ] Social login (Google, Facebook)
- [ ] Two-factor authentication
- [ ] User profile management
- [ ] Admin roles and permissions

See [SUMMARY.md](./SUMMARY.md) for more enhancement ideas.

---

## 👥 Support

### Documentation
- Read [AUTHENTICATION_GUIDE.md](./AUTHENTICATION_GUIDE.md) for detailed explanations
- Check [CHECKLIST.md](./CHECKLIST.md) for testing procedures
- Review [ARCHITECTURE.md](./ARCHITECTURE.md) for system understanding

### Common Issues
- Browser console (F12) shows client-side errors
- Terminal shows server-side errors
- Network tab shows API request/response details

---

## 🎉 Success Indicators

Your authentication system is working if:

- ✅ Users can create accounts
- ✅ Users can login with credentials
- ✅ Users stay logged in after refresh
- ✅ Avatar shows in navbar when logged in
- ✅ Dropdown menu works (Cart, Orders, Logout)
- ✅ Logout clears session
- ✅ Passwords are hashed in database
- ✅ Cookies are HTTP-only

---

## 📝 Credits

**Project**: QuickCart E-Commerce  
**Authentication System**: Custom JWT-based  
**Documentation**: Comprehensive beginner-friendly guides  
**Status**: ✅ Production-ready (with proper JWT_SECRET)  

---

## 🔐 Security Notice

**Before deploying to production:**

1. Change `JWT_SECRET` to a strong random string (32+ characters)
2. Verify MongoDB connection is secure
3. Enable HTTPS/SSL certificate
4. Test on production environment
5. Review security checklist in [CHECKLIST.md](./CHECKLIST.md)

---

## 📄 License

This project uses a custom authentication system built with open-source technologies.

---

**Happy Coding! 🚀**

For questions or issues, refer to the comprehensive documentation in this repository.
