# 🗺️ Authentication System Architecture

This document provides a visual overview of how all the components work together.

---

## 🏗️ System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐         │
│  │   Signup    │    │    Login    │    │   Navbar    │         │
│  │   Page      │    │    Page     │    │  Component  │         │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘         │
│         │                   │                   │                │
│         └───────────────────┴───────────────────┘                │
│                             │                                     │
│                    ┌────────▼────────┐                           │
│                    │   AppContext    │   (Global State)          │
│                    │  - user         │                           │
│                    │  - logout()     │                           │
│                    │  - fetchUser()  │                           │
│                    └────────┬────────┘                           │
│                             │                                     │
│  ┌──────────────────────────┴────────────────────────┐          │
│  │            Cookie: auth-token (HTTP-only)          │          │
│  └─────────────────────────────────────────────────────┘         │
└───────────────────────────────┬─────────────────────────────────┘
                                │
                    HTTP Requests (JSON)
                                │
┌───────────────────────────────▼─────────────────────────────────┐
│                         NEXT.JS SERVER                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              API Routes (/app/api/auth/)              │       │
│  │                                                        │       │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │       │
│  │  │   Signup    │  │    Login    │  │   Logout    │  │       │
│  │  │   /signup   │  │   /login    │  │  /logout    │  │       │
│  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  │       │
│  │         │                │                 │          │       │
│  │         │      ┌─────────┴──────┐          │          │       │
│  │         │      │   Get User     │          │          │       │
│  │         │      │     /user      │          │          │       │
│  │         │      └────────┬───────┘          │          │       │
│  │         │               │                  │          │       │
│  └─────────┼───────────────┼──────────────────┼──────────┘       │
│            │               │                  │                   │
│            └───────┬───────┴──────────────────┘                   │
│                    │                                               │
│            ┌───────▼────────┐                                     │
│            │   lib/auth.js   │   (Utilities)                      │
│            │                 │                                     │
│            │ • hashPassword()      • comparePassword()            │
│            │ • createToken()       • verifyToken()                │
│            │ • getUserFromRequest()                               │
│            └───────┬────────┘                                     │
│                    │                                               │
│            ┌───────▼────────┐                                     │
│            │  models/User.js │   (Database Schema)                │
│            │                 │                                     │
│            │ • name          • email                              │
│            │ • password      • imageUrl                           │
│            │ • cartItems     • timestamps                         │
│            └───────┬────────┘                                     │
│                    │                                               │
└────────────────────┼───────────────────────────────────────────┘
                     │
            Database Queries
                     │
┌────────────────────▼─────────────────────────────────────────────┐
│                        MONGODB DATABASE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐       │
│  │                   Users Collection                     │       │
│  │                                                        │       │
│  │  {                                                     │       │
│  │    "_id": "507f1f77bcf86cd799439011",                │       │
│  │    "name": "John Doe",                                │       │
│  │    "email": "john@example.com",                       │       │
│  │    "password": "$2a$10$KIX...",  ← Hashed!           │       │
│  │    "imageUrl": "/default-avatar.png",                 │       │
│  │    "cartItems": {},                                   │       │
│  │    "createdAt": "2025-11-21T...",                     │       │
│  │    "updatedAt": "2025-11-21T..."                      │       │
│  │  }                                                     │       │
│  └──────────────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 User Flow Diagrams

### 1️⃣ Signup Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Opens /signup page
     ▼
┌──────────────┐
│ Signup Form  │
│              │
│ • Name       │
│ • Email      │
│ • Password   │
│ • Confirm    │
└────┬─────────┘
     │
     │ 2. Submits form
     ▼
┌──────────────────┐
│ Client Validates │
│                  │
│ ✓ Fields filled  │
│ ✓ Email format   │
│ ✓ Password len   │
│ ✓ Pass match     │
└────┬─────────────┘
     │
     │ 3. POST /api/auth/signup
     ▼
┌──────────────────┐
│  Signup API      │
│                  │
│ 1. Validate      │
│ 2. Check exists  │
│ 3. Hash password │
│ 4. Save to DB    │
│ 5. Create JWT    │
│ 6. Set cookie    │
└────┬─────────────┘
     │
     │ 4. Response: { success: true, user }
     ▼
┌──────────────────┐
│  AppContext      │
│                  │
│ Updates user     │
│ state            │
└────┬─────────────┘
     │
     │ 5. Redirect to /
     ▼
┌──────────────────┐
│  Home Page       │
│                  │
│ ✓ User logged in │
│ ✓ Avatar shows   │
└──────────────────┘
```

### 2️⃣ Login Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Opens /login page
     ▼
┌──────────────┐
│ Login Form   │
│              │
│ • Email      │
│ • Password   │
└────┬─────────┘
     │
     │ 2. Submits form
     ▼
┌──────────────────┐
│ Client Validates │
│                  │
│ ✓ Fields filled  │
└────┬─────────────┘
     │
     │ 3. POST /api/auth/login
     ▼
┌──────────────────┐
│  Login API       │
│                  │
│ 1. Find user     │
│ 2. Compare pass  │
│ 3. Create JWT    │
│ 4. Set cookie    │
└────┬─────────────┘
     │
     │ 4. Response: { success: true, user }
     ▼
┌──────────────────┐
│  AppContext      │
│                  │
│ Updates user     │
│ state            │
└────┬─────────────┘
     │
     │ 5. Redirect to /
     ▼
┌──────────────────┐
│  Home Page       │
│                  │
│ ✓ User logged in │
│ ✓ Avatar shows   │
└──────────────────┘
```

### 3️⃣ Session Verification Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Opens any page / refreshes
     ▼
┌──────────────────┐
│  AppContext      │
│  useEffect()     │
│                  │
│ Runs on mount    │
└────┬─────────────┘
     │
     │ 2. Calls fetchUser()
     ▼
┌──────────────────┐
│ GET /api/auth/user│
│                  │
│ Cookie sent      │
│ automatically    │
└────┬─────────────┘
     │
     │ 3. Server reads cookie
     ▼
┌──────────────────┐
│  User API        │
│                  │
│ 1. Read cookie   │
│ 2. Verify JWT    │
│ 3. Find user     │
│ 4. Return data   │
└────┬─────────────┘
     │
     │ 4. Response: { success: true, user }
     ▼
┌──────────────────┐
│  AppContext      │
│                  │
│ setUser(data)    │
└────┬─────────────┘
     │
     │ 5. UI updates
     ▼
┌──────────────────┐
│  Navbar          │
│                  │
│ ✓ Shows avatar   │
│ ✓ User menu      │
└──────────────────┘
```

### 4️⃣ Logout Flow

```
┌─────────┐
│  User   │
└────┬────┘
     │
     │ 1. Clicks "Logout" in dropdown
     ▼
┌──────────────────┐
│  Navbar          │
│                  │
│ Calls logout()   │
└────┬─────────────┘
     │
     │ 2. AppContext.logout()
     ▼
┌──────────────────┐
│ POST /api/auth/   │
│      logout       │
└────┬─────────────┘
     │
     │ 3. Server clears cookie
     ▼
┌──────────────────┐
│  Logout API      │
│                  │
│ Set cookie       │
│ maxAge = 0       │
└────┬─────────────┘
     │
     │ 4. Response: { success: true }
     ▼
┌──────────────────┐
│  AppContext      │
│                  │
│ setUser(null)    │
│ setCartItems({}) │
└────┬─────────────┘
     │
     │ 5. Redirect to /
     ▼
┌──────────────────┐
│  Home Page       │
│                  │
│ ✓ User logged out│
│ ✓ Shows "Account"│
└──────────────────┘
```

---

## 🔐 Security Layers

```
┌────────────────────────────────────────────┐
│         SECURITY LAYER 1: CLIENT           │
│                                            │
│  • Input validation (email, password len)  │
│  • Password match check                    │
│  • Form error handling                     │
└─────────────────┬──────────────────────────┘
                  │
┌─────────────────▼──────────────────────────┐
│         SECURITY LAYER 2: TRANSPORT        │
│                                            │
│  • HTTPS (in production)                   │
│  • HTTP-only cookies                       │
│  • SameSite cookie policy                  │
└─────────────────┬──────────────────────────┘
                  │
┌─────────────────▼──────────────────────────┐
│         SECURITY LAYER 3: SERVER           │
│                                            │
│  • Server-side input validation            │
│  • Email uniqueness check                  │
│  • Password hashing (bcrypt + salt)        │
│  • JWT token signing with secret           │
│  • Token expiration (7 days)               │
└─────────────────┬──────────────────────────┘
                  │
┌─────────────────▼──────────────────────────┐
│         SECURITY LAYER 4: DATABASE         │
│                                            │
│  • Password stored as hash only            │
│  • Email unique constraint                 │
│  • Connection string protected             │
└────────────────────────────────────────────┘
```

---

## 📦 Data Flow

### Password Storage

```
User Password: "password123"
       │
       ▼
  Hash with bcrypt + random salt
       │
       ▼
Generated Hash: "$2a$10$KIXmv8s2F7h..."
       │
       ▼
  Stored in MongoDB
       │
       ▼
Original password is GONE!
(Cannot be retrieved)
```

### JWT Token

```
User Data:
  • userId: "507f1f77bcf86cd799439011"
  • email: "john@example.com"
  • name: "John Doe"
       │
       ▼
  Sign with JWT_SECRET
       │
       ▼
JWT Token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
       │
       ▼
  Store in HTTP-only cookie
       │
       ▼
Cookie: auth-token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
       │
       ▼
Sent with every request automatically
       │
       ▼
  Server verifies signature
       │
       ▼
  Extract user data from token
```

---

## 🛣️ Route Structure

```
/
├── login/
│   └── page.jsx                    → Login page UI
│
├── signup/
│   └── page.jsx                    → Signup page UI
│
└── api/
    └── auth/
        ├── signup/
        │   └── route.js            → POST - Create new user
        │
        ├── login/
        │   └── route.js            → POST - Authenticate user
        │
        ├── logout/
        │   └── route.js            → POST - Clear session
        │
        └── user/
            └── route.js            → GET - Get current user
```

---

## 🔄 State Management

```
┌────────────────────────────────────────────┐
│              AppContext                    │
│         (Global State Provider)            │
├────────────────────────────────────────────┤
│                                            │
│  State:                                    │
│  ├─ user (null | UserObject)              │
│  ├─ isLoading (boolean)                   │
│  ├─ products (array)                      │
│  ├─ cartItems (object)                    │
│  └─ isSeller (boolean)                    │
│                                            │
│  Functions:                                │
│  ├─ fetchUser()                           │
│  ├─ logout()                              │
│  ├─ addToCart(itemId)                     │
│  ├─ updateCartQuantity(id, qty)           │
│  ├─ getCartCount()                        │
│  └─ getCartAmount()                       │
│                                            │
└────────────────────────────────────────────┘
         │          │          │
         ▼          ▼          ▼
    ┌────────┐ ┌────────┐ ┌────────┐
    │ Navbar │ │ Pages  │ │ Other  │
    │        │ │        │ │Components│
    └────────┘ └────────┘ └────────┘
```

---

## 🎯 Key Takeaways

1. **Frontend** handles UI and basic validation
2. **API Routes** handle business logic and security
3. **Auth Utils** provide reusable security functions
4. **Database** stores data securely
5. **Cookies** maintain session state
6. **AppContext** provides global state access

---

## 📚 File Relationships

```
AppContext.jsx
  ├─→ Calls: /api/auth/user
  ├─→ Calls: /api/auth/logout
  └─→ Provides state to: Navbar, Pages

Navbar.jsx
  ├─→ Uses: useAppContext()
  └─→ Displays: user data, logout button

Login/Signup Pages
  ├─→ Call: /api/auth/login or /api/auth/signup
  └─→ Handle: form submission, validation

API Routes
  ├─→ Use: lib/auth.js functions
  ├─→ Use: models/User.js
  └─→ Connect: MongoDB

lib/auth.js
  ├─→ Uses: bcryptjs, jose
  └─→ Provides: utility functions

models/User.js
  ├─→ Defines: schema
  └─→ Connects: MongoDB
```

---

This architecture provides a secure, scalable, and maintainable authentication system! 🎉

For more details, see:
- `AUTHENTICATION_GUIDE.md` - Beginner-friendly explanations
- `SUMMARY.md` - What was implemented
- `CHECKLIST.md` - Testing and verification

Happy coding! 🚀
