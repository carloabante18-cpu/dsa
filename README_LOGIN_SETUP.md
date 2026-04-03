# Login System Setup Guide (localStorage Version)

## Quick Setup - No Database Required!

1. **Initialize Users:**
   - Open `setup_users.js` in your browser console or run it once
   - This will create 3 test users in localStorage

2. **Test Users Created:**
   - **Username:** `juan_user` | **Password:** `user123`
   - **Username:** `maria_admin` | **Password:** `admin123` 
   - **Username:** `test_user` | **Password:** `test123`

## File Structure

```
ecom/
├── login.html              # Login page (frontend)
├── login.js                # Login JavaScript with localStorage
├── dashboard.html          # User dashboard
├── login.css               # Login page styles
├── setup_users.js          # User initialization script
└── README_LOGIN_SETUP.md   # This file
```

## Features

### Login System
- ✅ Username/Password authentication (localStorage)
- ✅ Session management with localStorage/sessionStorage
- ✅ "Remember me" functionality
- ✅ Auto-logout after 24 hours
- ✅ Form validation
- ✅ Error handling and user feedback
- ✅ No database required!

### Registration System
- ✅ Create new accounts with auto-generated username
- ✅ Email validation to prevent duplicates
- ✅ All old accounts remain accessible
- ✅ Multiple users can register simultaneously
- ✅ Form validation and error handling
- ✅ Auto-redirect to login after successful registration

### User Dashboard
- ✅ Personalized welcome message
- ✅ User profile display
- ✅ Navigation cards for different features
- ✅ Logout functionality (redirects to home)
- ✅ Responsive design

### Security Features
- ✅ Session timeout
- ✅ Input validation
- ✅ Client-side authentication (for demo purposes)

## How to Use

1. **Default Users (Already available):**
   - `juan_user` / `user123`
   - `maria_admin` / `admin123`
   - `test_user` / `test123`

2. **Create New Account:**
   - Click "Register here" on login modal
   - Fill in full name, email, phone, password
   - Username will be auto-generated (email + random number)
   - Click "Create Account"
   - Your new username will be displayed

3. **Login:**
   - Use any default account OR your new account
   - All accounts remain accessible permanently
   - Multiple users can register and login

4. **Access Dashboard:**
   - After successful login, you'll be redirected to `dashboard.html`
   - The dashboard shows user information and navigation options

## Configuration

### Session Timeout
- Default: 24 hours
- Can be modified in `login.js` (line 131)

### User Management
- Users are stored in `localStorage` under key `ecom_users`
- You can add/remove users by modifying the users array

## Next Steps

To enhance the system:
1. Add password reset functionality
2. Implement user registration
3. Add email verification
4. Create admin panel
5. Add order management
6. Implement profile editing

## Troubleshooting

**Login Not Working:**
- Check browser console for errors
- Make sure users are setup in localStorage
- Open browser console and run: `console.log(JSON.parse(localStorage.getItem('ecom_users') || '[]'))`

**Dashboard Not Loading:**
- Clear browser cache
- Check session storage
- Verify user authentication data

**Users Not Found:**
- Run the setup script again
- Check if localStorage is enabled in browser
- Make sure you're using the correct username/password
