# Authentication Components Reference

## 📂 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── AuthLayout.jsx          # Layout wrapper for auth pages
│   │   ├── Login.jsx               # Login form component
│   │   └── Signup.jsx              # Signup form component
│   ├── layout/
│   │   ├── AppLayout.jsx           # Main app layout (updated)
│   │   ├── BottomNavigation.jsx    # Mobile bottom navigation (NEW)
│   │   ├── Header.jsx              # App header (updated with user info)
│   │   └── NavigationTabs.jsx      # Desktop navigation (updated with icons)
│   ├── ui/
│   │   ├── Card.jsx
│   │   ├── Modal.jsx
│   │   ├── Spinner.jsx
│   │   ├── Toast.jsx
│   │   └── EmptyState.jsx
│   ├── dashboard/
│   │   ├── StatCard.jsx
│   │   ├── BudgetCard.jsx
│   │   ├── CategoryChart.jsx
│   │   ├── RecentTransactions.jsx
│   │   └── SpendingInsights.jsx
│   └── transactions/
│       ├── TransactionForm.jsx
│       ├── TransactionCard.jsx
│       └── TransactionList.jsx
├── context/
│   ├── AuthContext.jsx             # Authentication state (NEW)
│   ├── BudgetContext.jsx
│   └── TransactionContext.jsx
├── utils/
│   ├── categories.js
│   └── calculations.js
└── App.jsx                         # Main app with auth routing (updated)
```

## 🔧 Component Details

### 1. AuthContext.jsx
**Purpose**: Global authentication state management

**Exports**:
- `AuthProvider` - Context provider component
- `useAuth()` - Custom hook for accessing auth state

**State**:
- `user` - Current logged-in user object
- `loading` - Boolean for initial load state
- `isAuthenticated` - Boolean for auth status

**Methods**:
```javascript
signup(name, email, password)  // Returns Promise<user>
login(email, password)          // Returns Promise<user>
logout()                        // Clears user session
```

**Usage**:
```javascript
import { useAuth } from '../../context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth();
  // Use auth methods and state
}
```

---

### 2. AuthLayout.jsx
**Purpose**: Consistent layout wrapper for authentication pages

**Props**:
- `children` - Form content to render
- `title` - Page title (e.g., "Welcome Back")
- `subtitle` - Optional subtitle text

**Features**:
- Gradient background
- Centered card design
- App logo and branding
- Responsive layout

**Usage**:
```javascript
<AuthLayout title="Welcome Back" subtitle="Sign in to continue">
  <form>...</form>
</AuthLayout>
```

---

### 3. Login.jsx
**Purpose**: User login form

**Props**:
- `onSwitchToSignup` - Callback to switch to signup view

**State**:
- `formData` - { email, password }
- `errors` - Validation errors object
- `isLoading` - Submit loading state
- `apiError` - Server/auth error message

**Validation**:
- Email required and valid format
- Password required and min 6 chars

**Events**:
- `handleChange(e)` - Updates form fields
- `handleSubmit(e)` - Submits login request
- `validate()` - Validates form data

---

### 4. Signup.jsx
**Purpose**: User registration form

**Props**:
- `onSwitchToLogin` - Callback to switch to login view

**State**:
- `formData` - { name, email, password, confirmPassword }
- `errors` - Validation errors object
- `isLoading` - Submit loading state
- `apiError` - Server/auth error message

**Validation**:
- Name required and min 2 chars
- Email required and valid format
- Password required and min 6 chars
- Confirm password must match

**Events**:
- `handleChange(e)` - Updates form fields
- `handleSubmit(e)` - Submits signup request
- `validate()` - Validates form data

---

### 5. BottomNavigation.jsx
**Purpose**: Mobile bottom tab navigation

**Props**:
- `activeTab` - Currently active tab ID
- `setActiveTab` - Function to change active tab
- `tabs` - Array of tab objects [{ id, label }]

**Features**:
- Fixed to bottom on mobile (<768px)
- Hidden on desktop (≥768px)
- Icons for each tab
- Active state indicators
- Smooth transitions

**Tab Icons**:
- `dashboard` → Home icon
- `add` → Plus icon
- `history` → History icon

---

### 6. NavigationTabs.jsx (Updated)
**Purpose**: Desktop horizontal tab navigation

**Props**:
- `activeTab` - Currently active tab ID
- `setActiveTab` - Function to change active tab
- `tabs` - Array of tab objects [{ id, label }]

**Changes**:
- Added icons alongside labels
- Hidden on mobile (<768px)
- Visible on desktop (≥768px)

---

### 7. Header.jsx (Updated)
**Purpose**: App header with user info and balance

**Props**:
- `balance` - Current account balance

**New Features**:
- Displays user name with welcome message
- Logout button with icon
- Responsive layout
- Uses `useAuth()` hook
- Uses `formatCurrency()` for INR

**Layout**:
- Mobile: Stacked layout
- Desktop: Horizontal layout

---

### 8. App.jsx (Updated)
**Purpose**: Main application entry point

**Component Hierarchy**:
```
App (AuthProvider wrapper)
└── AppContent
    ├── Loading State (Spinner)
    ├── Unauthenticated State
    │   ├── Login
    │   └── Signup
    └── Authenticated State (TransactionProvider + BudgetProvider)
        └── AuthenticatedApp
            ├── AppLayout
            ├── Header
            ├── NavigationTabs (desktop)
            ├── BottomNavigation (mobile)
            ├── Dashboard Tab
            ├── Add Transaction Tab
            └── History Tab
```

**State**:
- `authView` - Current auth view ('login' or 'signup')

**Conditional Rendering**:
1. If `loading === true`: Show spinner
2. If `!isAuthenticated`: Show Login/Signup
3. If `isAuthenticated`: Show main app

---

## 🎨 Styling Guide

### Tailwind Classes Used

**Auth Pages**:
- Background: `bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500`
- Card: `bg-white rounded-2xl shadow-2xl p-8`

**Input Fields**:
- Base: `w-full pl-10 pr-4 py-3 border rounded-lg`
- Focus: `focus:outline-none focus:ring-2 focus:ring-indigo-500`
- Error: `border-red-300 focus:ring-red-500`

**Buttons**:
- Primary: `bg-indigo-600 hover:bg-indigo-700 text-white`
- Logout: `text-gray-700 hover:text-red-600 hover:bg-red-50`

**Navigation**:
- Active Tab: `text-indigo-600 font-semibold`
- Inactive Tab: `text-gray-500 hover:text-gray-700`

### Responsive Breakpoints
- Mobile: `< 768px` (md breakpoint)
- Desktop: `≥ 768px`

---

## 🔄 Data Flow

### Authentication Flow
```
User Input → Component State → AuthContext → localStorage
                                    ↓
                            Update app state
                                    ↓
                        Re-render App with new auth status
```

### Login Sequence
```
1. User enters email/password
2. Login.jsx validates input
3. Calls login() from useAuth()
4. AuthContext verifies credentials
5. Updates user state
6. Saves to localStorage
7. App.jsx detects isAuthenticated = true
8. Renders AuthenticatedApp
```

### Logout Sequence
```
1. User clicks logout in Header
2. Calls logout() from useAuth()
3. AuthContext clears user state
4. Removes from localStorage
5. App.jsx detects isAuthenticated = false
6. Renders Login component
```

---

## 🧪 Testing Components

### Testing Login Component
```javascript
// Test email validation
1. Leave email empty → Should show "Email is required"
2. Enter invalid email → Should show "Email is invalid"
3. Enter valid email → Error should clear

// Test password validation
4. Leave password empty → Should show "Password is required"
5. Enter < 6 chars → Should show "Password must be at least 6 characters"
6. Enter valid password → Error should clear

// Test submission
7. Submit with invalid data → Should show validation errors
8. Submit with wrong credentials → Should show "Invalid email or password"
9. Submit with correct credentials → Should log in successfully
```

### Testing Signup Component
```javascript
// Test all validations
1. Name < 2 chars → Error
2. Invalid email → Error
3. Password < 6 chars → Error
4. Passwords don't match → Error
5. Email already exists → Error
6. Valid data → Success

// Test switch to login
7. Click "Sign In" link → Should show login form
```

### Testing Navigation
```javascript
// Desktop
1. Resize to > 768px → Top tabs visible, bottom nav hidden
2. Click each tab → Should change active state and content

// Mobile
3. Resize to < 768px → Bottom nav visible, top tabs hidden
4. Tap each tab → Should change active state and content
5. Active indicator → Should show dot under icon
```

---

## 📦 Dependencies

**React Packages**:
- `react` - Core library
- `lucide-react` - Icon library

**Icons Used**:
- `Home` - Dashboard/home navigation
- `Plus` - Add transaction navigation
- `History` - Transaction history
- `Mail` - Email input field
- `Lock` - Password input field
- `User` - Name/profile
- `LogIn` - Login button
- `UserPlus` - Signup button
- `LogOut` - Logout button
- `Wallet` - App branding
- `IndianRupee` - Currency symbol
- `AlertCircle` - Error messages

---

## 🚀 Future Enhancements

### Planned Features
1. **Profile Page**:
   - Edit user info
   - Change password
   - Upload avatar

2. **Password Reset**:
   - Forgot password link
   - Email verification
   - Reset password form

3. **Enhanced Security**:
   - Password strength meter
   - Show/hide password toggle
   - Two-factor authentication

4. **Social Login**:
   - Google OAuth
   - Facebook login
   - GitHub login

5. **User Settings**:
   - Theme preferences
   - Currency selection
   - Notification settings

---

## 📚 Additional Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Lucide Icons**: https://lucide.dev/icons
- **React Context**: https://react.dev/learn/passing-data-deeply-with-context
- **localStorage API**: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage

---

**Last Updated**: January 4, 2025
