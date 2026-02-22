# Auth App - Angular 19 with NgRx

A comprehensive Angular 19 application with authentication, state management, and modern best practices.

## 🚀 Features

### Tech Stack

- **Angular 19** - Latest Angular framework
- **Angular Material** - UI component library
- **NgRx** - State management with Store, Effects, Actions, Reducers, and Selectors
- **Reactive Forms** - Form handling with validators
- **TypeScript** - Type-safe development
- **ESLint & Prettier** - Code quality and formatting
- **Jest** - Unit testing framework

### Architecture

#### Presentation Layer

- Angular Components
- Angular Material UI
- Reactive Forms

#### State Layer

- NgRx Store (centralized state)
- Actions (dispatch commands)
- Reducers (state updates)
- Effects (side effects & async operations)
- Selectors (derived state)

#### Data Layer

- API Services
- HTTP Interceptors:
  - **Auth Interceptor** - Adds JWT token to requests
  - **Error Interceptor** - Maps API errors to user-friendly messages
  - **Correlation ID Interceptor** - Adds unique request IDs for backend tracing

### Security Features

- JWT Token authentication
- Auth Guard - Protects routes
- Login Guard - Prevents authenticated users from accessing login page
- Token storage in localStorage
- Auth Helper - Token decoding and validation utilities

### Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── login.guard.ts
│   │   ├── helpers/
│   │   │   └── auth.helper.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.functional.ts
│   │   │   ├── error.interceptor.functional.ts
│   │   │   └── correlation-id.interceptor.functional.ts
│   │   └── services/
│   │       └── auth.service.ts
│   ├── features/
│   │   ├── auth/
│   │   │   └── login/
│   │   │       ├── login.component.ts
│   │   │       ├── login.component.html
│   │   │       └── login.component.scss
│   │   └── dashboard/
│   │       ├── dashboard.component.ts
│   │       ├── dashboard.component.html
│   │       └── dashboard.component.scss
│   ├── state/
│   │   └── auth/
│   │       ├── auth.actions.ts
│   │       ├── auth.effects.ts
│   │       ├── auth.reducer.ts
│   │       ├── auth.selectors.ts
│   │       └── auth.state.ts
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
└── styles.scss
```

## 📦 Installation

```bash
# Install dependencies
npm install
```

## 🛠️ Development

```bash
# Start development server
npm start

# Navigate to http://localhost:4200/
```

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🎨 Code Quality

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

## 🔧 Build

```bash
# Build for production
npm run build

# The build artifacts will be stored in the `dist/` directory
```

## 🔐 Authentication Flow

### Login Process

1. User enters credentials in the login form
2. Component dispatches `login` action to NgRx store
3. Effect intercepts the action and calls AuthService
4. AuthService sends POST request to `http://localhost/api/auth/login`
5. On success:
   - Token is stored in localStorage
   - User data is stored in NgRx store
   - User is redirected to dashboard
6. On failure:
   - Error message is displayed
   - User remains on login page

### API Endpoint

**POST** `http://localhost/api/auth/login`

**Request Body:**

```json
{
  "username": "your-username",
  "password": "your-password"
}
```

**Expected Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user123",
    "username": "your-username",
    "email": "user@example.com"
  }
}
```

### Protected Routes

- `/dashboard` - Requires authentication (AuthGuard)
- `/login` - Redirects to dashboard if already authenticated (LoginGuard)

## 🎯 NgRx State Management

### Store Structure

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    loading: boolean,
    error: string | null,
    isAuthenticated: boolean
  }
}
```

### Available Actions

- `login` - Initiate login
- `loginSuccess` - Login successful
- `loginFailure` - Login failed
- `logout` - Logout user
- `logoutSuccess` - Logout successful
- `loadUserFromToken` - Validate existing token
- `loadUserFromTokenSuccess` - Token valid
- `loadUserFromTokenFailure` - Token invalid

### Selectors

- `selectUser` - Get current user
- `selectToken` - Get auth token
- `selectIsAuthenticated` - Check authentication status
- `selectAuthLoading` - Get loading state
- `selectAuthError` - Get error message

## 🔌 HTTP Interceptors

### 1. Correlation ID Interceptor

- Adds unique `X-Correlation-Id` and `X-Request-Id` headers to every request
- Useful for backend log tracing and debugging

### 2. Auth Interceptor

- Automatically adds JWT token to all authenticated requests
- Header format: `Authorization: Bearer <token>`

### 3. Error Interceptor

- Catches HTTP errors
- Maps error codes to user-friendly messages
- Handles common HTTP status codes (400, 401, 403, 404, 500)

## 🎨 UI Components (Angular Material)

- Material Card
- Material Form Fields
- Material Input
- Material Button
- Material Icon
- Material Toolbar
- Material Progress Spinner

## 📝 Form Validation

Login form includes:

- **Username**: Required, minimum 3 characters
- **Password**: Required, minimum 6 characters
- Real-time validation feedback
- Password visibility toggle
- Loading state during submission

## 🔄 State Persistence

- JWT tokens are stored in localStorage
- Tokens persist across browser sessions
- Automatic token validation on app initialization

## 🚦 Routing

| Route        | Component          | Guard      | Description           |
| ------------ | ------------------ | ---------- | --------------------- |
| `/`          | -                  | -          | Redirects to `/login` |
| `/login`     | LoginComponent     | LoginGuard | Login page            |
| `/dashboard` | DashboardComponent | AuthGuard  | Protected dashboard   |
| `**`         | -                  | -          | Redirects to `/login` |

## 🔐 Security Best Practices

1. **JWT Storage**: Tokens stored in localStorage (consider httpOnly cookies for production)
2. **Route Protection**: All protected routes use AuthGuard
3. **Token Validation**: Automatic token validation on app load
4. **Error Handling**: Safe error messages without exposing system details
5. **HTTPS**: Use HTTPS in production
6. **CORS**: Configure CORS on backend

## 🎓 Usage Example

### Component Dispatch Action

```typescript
// In login.component.ts
onSubmit(): void {
  if (this.loginForm.valid) {
    const { username, password } = this.loginForm.value;
    this.store.dispatch(AuthActions.login({ username, password }));
  }
}
```

### Using Selectors

```typescript
// Subscribe to auth state
this.loading$ = this.store.select(selectAuthLoading);
this.error$ = this.store.select(selectAuthError);
this.user$ = this.store.select(selectUser);
```

## 🐛 Troubleshooting

### CORS Errors

If you encounter CORS errors, ensure your backend API has proper CORS configuration:

```typescript
// Example backend CORS configuration
{
  "origin": "http://localhost:4200",
  "credentials": true
}
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev/)
- [Angular Material](https://material.angular.io/)
- [NgRx Documentation](https://ngrx.io/)
- [RxJS Documentation](https://rxjs.dev/)

## 📄 License

MIT

## 👥 Contributing

Feel free to submit issues and enhancement requests!

---

**Note**: This is a development setup. For production, consider:

- Using environment-specific API URLs
- Implementing refresh token logic
- Using httpOnly cookies for token storage
- Adding comprehensive error logging
- Implementing rate limiting
- Adding security headers
- Setting up CI/CD pipelines

Please create a new Angular project with below technologies. I want the first login page where it will hit my web api end point http://localhost/api/auth/login and parameter will be username and password

Angular 19,
Angular material library
Ngrx with Component Dispatch an Action, Side effect, Reducer , store, selector
Routing + guards + auth helper
A small Auth service + Http interceptor for tokens
Global error handling interceptor (map API errors to UI-friendly messages)
Correlation/Request-Id header interceptor (great for backend log tracing)
Use Reactive Forms as default (Material works best with it)
ESLint (Angular ESLint),Prettier
Unit tests: Jest (popular)
Keep API results in store → reuse until refresh

Presentation Layer
├── Angular Components
├── Angular Material UI
└── Reactive Forms

State Layer
├── NgRx Store
├── Actions
├── Reducers
├── Effects
└── Selectors

Data Layer
├── API Services
└── Http Interceptors
