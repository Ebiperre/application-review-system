# Quick Start Guide

Get the Application Review System up and running in 5 minutes.

## Prerequisites

- Node.js 18+ installed
- Docker and Docker Compose installed (recommended)
- OR MongoDB 7+ running locally

## Option 1: Docker (Recommended - Easiest)

```bash
# 1. Start everything with Docker Compose
docker-compose up -d

# 2. Check the logs
docker-compose logs -f app

# 3. Open Swagger documentation
open http://localhost:3000/api
```

That's it! The application and MongoDB are now running.

## Option 2: Local Development

```bash
# 1. Install dependencies
npm install

# 2. Copy environment file
cp .env.example .env

# 3. Start MongoDB (if not already running)
# On macOS with Homebrew:
brew services start mongodb-community

# OR use Docker for MongoDB only:
docker run -d -p 27017:27017 --name mongodb mongo:7

# 4. Start the application in development mode
npm run start:dev

# 5. Open Swagger documentation
open http://localhost:3000/api
```

## Testing the API

### Using Swagger UI (Easiest)

1. Navigate to http://localhost:3000/api
2. Click on any endpoint
3. Click "Try it out"
4. Fill in the example data
5. Click "Execute"

### Using curl

```bash
# 1. Create an application
curl -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "programName": "Test Program",
    "question1": "Answer 1",
    "question2": "Answer 2",
    "question3": "Answer 3"
  }'

# Note the applicationId from the response (e.g., APP-XXXXXXXX)

# 2. Screen the application
curl -X POST http://localhost:3000/screenings/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "status": "APPROVED",
    "comment": "Looks good",
    "screenerId": "screener-001"
  }'

# 3. Submit evaluation
curl -X POST http://localhost:3000/evaluations/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.5,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.5,
    "teamCapacity": 3.5,
    "comment": "Strong application",
    "evaluatorId": "evaluator-001"
  }'

# 4. View results
curl http://localhost:3000/results/APP-XXXXXXXX
```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov
```

## Common Commands

```bash
# Development mode with hot-reload
npm run start:dev

# Build for production
npm run build

# Run production build
npm run start:prod

# Run linter
npm run lint

# Format code
npm run format
```

## Stopping the Application

### Docker
```bash
docker-compose down

# Remove volumes (clears database)
docker-compose down -v
```

### Local
Press `Ctrl+C` to stop the development server

## Next Steps

1. Read the [README.md](README.md) for comprehensive documentation
2. Check [API_EXAMPLES.md](API_EXAMPLES.md) for more API examples
3. Review [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) for architecture details

## Troubleshooting

### Port 3000 already in use
```bash
# Kill the process using port 3000
lsof -ti:3000 | xargs kill -9

# Or change the port in .env
PORT=3001
```

### MongoDB connection failed
```bash
# Check if MongoDB is running
docker ps | grep mongo

# Or start MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:7
```

### Tests failing
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm test
```

## Support

For detailed documentation, see:
- [README.md](README.md) - Complete documentation
- [API_EXAMPLES.md](API_EXAMPLES.md) - API testing examples
- Swagger UI - http://localhost:3000/api
