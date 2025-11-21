# 🚀 Quick Setup Guide

## Step 1: Environment Variables

Create a `.env.local` file in the root directory:

```bash
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_random_string_at_least_32_characters_long
NEXT_PUBLIC_CURRENCY=$
```

**Important**: Replace the values with your actual MongoDB URI and a strong JWT secret!

## Step 2: Install Dependencies (Already Done!)

```bash
npm install
```

## Step 3: Start Development Server

```bash
npm run dev
```

## Step 4: Test Your Authentication

1. Open `http://localhost:3000/signup`
2. Create an account
3. Try logging out and logging back in
4. Navigate around the site while logged in

## What Was Changed?

✅ Removed Clerk authentication  
✅ Added custom JWT-based authentication  
✅ Created login and signup pages  
✅ Updated Navbar with custom user menu  
✅ Added secure password hashing (bcrypt)  
✅ Added HTTP-only cookie sessions  

## File Structure

```
app/
├── login/page.jsx          # Login page
├── signup/page.jsx         # Signup page
└── api/auth/
    ├── signup/route.js     # Signup API
    ├── login/route.js      # Login API
    ├── logout/route.js     # Logout API
    └── user/route.js       # Get current user

lib/
└── auth.js                 # Authentication utilities

models/
└── User.js                 # Updated user model
```

## Need Help?

Read the comprehensive `AUTHENTICATION_GUIDE.md` for:
- Detailed explanations of how everything works
- Step-by-step user flows
- Code explanations
- Troubleshooting tips
- Security best practices

## Next Steps

1. Set up your MongoDB database
2. Add your environment variables
3. Test the authentication flow
4. Customize the design to match your brand
5. Add additional features (password reset, email verification, etc.)

Happy coding! 🎉
