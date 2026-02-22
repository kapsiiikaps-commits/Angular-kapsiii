# Quick Start Guide

## Installation

```bash
npm install
```

## Development Server

```bash
npm start
```

Navigate to `http://localhost:4200/`

## Login Credentials

The application expects a backend API at:
```
POST http://localhost/api/auth/login
```

### Request Format
```json
{
  "username": "your-username",
  "password": "your-password"
}
```

### Expected Response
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

## Mock Backend (Optional)

If you don't have a backend ready, you can use a mock API service:

### Option 1: JSON Server
```bash
npm install -g json-server
```

Create `db.json`:
```json
{
  "users": [
    {
      "id": "1",
      "username": "admin",
      "password": "admin123",
      "email": "admin@example.com"
    }
  ]
}
```

Run:
```bash
json-server --watch db.json --port 80 --routes routes.json
```

### Option 2: Use Angular In-Memory Web API
```bash
npm install angular-in-memory-web-api --save-dev
```

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage
npm run test:coverage
```

## Code Quality

```bash
# Lint
npm run lint

# Format
npm run format
```

## Build

```bash
# Development build
npm run build

# Production build  
npm run build -- --configuration production
```

## Project Structure Overview

```
src/app/
├── core/               # Core services, guards, interceptors
│   ├── guards/         # Route guards
│   ├── helpers/        # Utility helpers
│   ├── interceptors/   # HTTP interceptors
│   └── services/       # Core services
├── features/           # Feature modules
│   ├── auth/login/     # Login feature
│   └── dashboard/      # Dashboard feature
└── state/              # NgRx state management
    └── auth/           # Auth state
```

## Key Features Implemented

✅ Angular 19  
✅ Angular Material UI  
✅ NgRx (Store, Actions, Effects, Reducers, Selectors)  
✅ Reactive Forms with Validation  
✅ Auth Guard & Login Guard  
✅ JWT Token Authentication  
✅ HTTP Interceptors (Auth, Error, Correlation ID)  
✅ Routing with Lazy Loading  
✅ ESLint & Prettier  
✅ Jest Unit Tests  
✅ TypeScript Path Aliases  

## Common Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server |
| `npm test` | Run tests |
| `npm run lint` | Lint code |
| `npm run format` | Format code |
| `npm run build` | Build app |

## Troubleshooting

### Port 4200 already in use
```bash
# Kill the process using port 4200
npx kill-port 4200

# Or use a different port
ng serve --port 4201
```

### Module not found errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### CORS errors
Configure your backend API to allow requests from `http://localhost:4200`

## Next Steps

1. ✅ Project setup complete
2. ⏳ Set up backend API or mock server
3. ⏳ Test login functionality
4. ⏳ Add more features (registration, profile, etc.)
5. ⏳ Add more unit tests
6. ⏳ Configure CI/CD

## Support

For detailed documentation, see [README.md](README.md)
