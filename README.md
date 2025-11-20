# Application Review System

Backend service for managing application review workflows - from submission through screening and evaluation to final results. Built with NestJS and MongoDB.

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Setup & Installation](#setup--installation)
- [Running the Application](#running-the-application)
- [Running Tests](#running-tests)
- [API Documentation](#api-documentation)
- [Data Models](#data-models)
- [Weighted Scoring System](#weighted-scoring-system)
- [Assumptions & Trade-offs](#assumptions--trade-offs)
- [Scalability Considerations](#scalability-considerations)
- [Future Improvements](#future-improvements)

## Overview

The system handles the full application review pipeline:

1. **Application Submission** - Applicants submit applications with responses to three questions
2. **Screening Workflow** - Screeners review and mark applications as APPROVED, REJECTED, or NEEDS_CLARIFICATION
3. **Evaluation Workflow** - Evaluators score approved applications on four weighted criteria
4. **Consolidated Results** - Admin dashboard showing all application data and scores

## Tech Stack

- **Framework**: NestJS (TypeScript)
- **Database**: MongoDB with Mongoose ODM
- **Validation**: class-validator & class-transformer
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest
- **Containerization**: Docker & Docker Compose

## Architecture

The application follows NestJS best practices with a modular architecture:

```
src/
├── applications/           # Application submission module
│   ├── applications.controller.ts
│   ├── applications.service.ts
│   └── applications.module.ts
├── screenings/            # Screening workflow module
│   ├── screenings.controller.ts
│   ├── screenings.service.ts
│   └── screenings.module.ts
├── evaluations/           # Evaluation workflow module
│   ├── evaluations.controller.ts
│   ├── evaluations.service.ts
│   └── evaluations.module.ts
├── results/               # Consolidated results module
│   ├── results.controller.ts
│   ├── results.service.ts
│   └── results.module.ts
├── schemas/               # MongoDB schemas
│   ├── application.schema.ts
│   ├── screening.schema.ts
│   └── evaluation.schema.ts
├── dto/                   # Data Transfer Objects with validation
│   ├── create-application.dto.ts
│   ├── create-screening.dto.ts
│   └── create-evaluation.dto.ts
├── services/              # Shared services
│   └── scoring.service.ts
└── main.ts
```

### Design Principles

- **Separation of Concerns**: Each module handles a specific domain (applications, screenings, evaluations, results)
- **Thin Controllers**: Controllers handle HTTP concerns only, delegating business logic to services
- **Service Layer**: Business logic is encapsulated in service classes
- **DTO Validation**: All input is validated using DTOs with class-validator decorators
- **Schema-Based Models**: MongoDB models are defined using Mongoose schemas

## Setup & Installation

### Prerequisites

- Node.js 18+ (24.3.0 recommended)
- MongoDB 7+
- npm or yarn

### Local Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd application-review-system
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/application-review
```

4. Ensure MongoDB is running locally or update `MONGODB_URI` to point to your MongoDB instance.

### Docker Setup

Alternatively, use Docker Compose to run the entire stack:

```bash
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Application API on port 3000

## Running the Application

### Development Mode

```bash
# Watch mode with hot-reload
npm run start:dev
```

### Production Mode

```bash
# Build the application
npm run build

# Run the built application
npm run start:prod
```

### Using Docker

```bash
docker-compose up
```

Once running, the application will be available at:
- API: `http://localhost:3000`
- Swagger Documentation: `http://localhost:3000/api`

## Running Tests

### Unit Tests

```bash
npm run test
```

### Test Coverage

```bash
npm run test:cov
```

### Watch Mode

```bash
npm run test:watch
```

### Test Highlights

The test suite includes:

1. **Scoring Logic Tests** (`src/services/scoring.service.spec.ts`):
   - Weighted score calculation for individual evaluators
   - Final application score averaging across multiple evaluators
   - Per-criterion averages
   - Edge cases (empty arrays, rounding, weight distribution)

2. **Validation Tests** (`src/dto/create-application.dto.spec.ts`):
   - Required field validation
   - Email format validation
   - Invalid payload handling
   - Multiple validation errors

## API Documentation

The API is fully documented using Swagger/OpenAPI. Access the interactive documentation at:

```
http://localhost:3000/api
```

### Quick API Reference

#### Applications

- `POST /applications` - Submit a new application
- `GET /applications` - Get all applications
- `GET /applications/:applicationId` - Get specific application

#### Screenings

- `GET /screenings/pending` - Get applications pending screening
- `GET /screenings/approved` - Get approved applications
- `POST /screenings/:applicationId` - Submit screening decision
- `PUT /screenings/:applicationId` - Update screening decision
- `GET /screenings/:applicationId` - Get screening for application
- `GET /screenings` - Get all screenings

#### Evaluations

- `GET /evaluations/approved-applications` - Get applications ready for evaluation
- `POST /evaluations/:applicationId` - Submit evaluation
- `GET /evaluations/:applicationId` - Get evaluations for application
- `GET /evaluations/:applicationId/score` - Get final score for application
- `GET /evaluations` - Get all evaluations

#### Results (Admin Dashboard)

- `GET /results` - Get consolidated results for all applications
- `GET /results/:applicationId` - Get detailed consolidated result for specific application

### Example Request Flow

1. **Submit Application**:
```bash
curl -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john.doe@example.com",
    "programName": "Innovation Accelerator 2025",
    "question1": "Solving urban mobility challenges",
    "question2": "AI-powered route optimization",
    "question3": "Daily commuters in major cities"
  }'
```

2. **Screen Application**:
```bash
curl -X POST http://localhost:3000/screenings/APP-12345678 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "APPROVED",
    "comment": "Strong application, meets all criteria",
    "screenerId": "screener-001"
  }'
```

3. **Evaluate Application**:
```bash
curl -X POST http://localhost:3000/evaluations/APP-12345678 \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.5,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.5,
    "teamCapacity": 3.5,
    "comment": "Excellent problem definition and market analysis",
    "evaluatorId": "evaluator-001"
  }'
```

4. **View Results**:
```bash
curl http://localhost:3000/results/APP-12345678
```

## Data Models

### Application

```typescript
{
  applicationId: string;      // Unique ID (auto-generated)
  fullName: string;
  email: string;
  programName: string;
  question1: string;
  question2: string;
  question3: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Screening

```typescript
{
  applicationId: string;
  status: 'APPROVED' | 'REJECTED' | 'NEEDS_CLARIFICATION';
  comment: string;
  screenerId: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Evaluation

```typescript
{
  applicationId: string;
  problemClarity: number;           // 0-5
  solutionFeasibility: number;      // 0-5
  marketPotential: number;          // 0-5
  teamCapacity: number;             // 0-5
  comment: string;
  evaluatorId: string;
  finalScore: number;               // Calculated weighted score
  createdAt: Date;
  updatedAt: Date;
}
```

### Relationships

- One Application can have one Screening (1:1)
- One Application can have multiple Evaluations (1:N)
- Screenings and Evaluations reference Applications via `applicationId`

## Weighted Scoring System

The evaluation system uses weighted scoring to calculate final scores:

### Criteria Weights

| Criterion              | Weight |
|------------------------|--------|
| Problem Clarity        | 25%    |
| Solution Feasibility   | 25%    |
| Market Potential       | 30%    |
| Team Capacity          | 20%    |

### Calculation

1. **Per-Evaluator Score**:
```
finalScore = (problemClarity × 0.25) +
             (solutionFeasibility × 0.25) +
             (marketPotential × 0.30) +
             (teamCapacity × 0.20)
```

2. **Application Final Score**:
```
applicationScore = average(all evaluator finalScores)
```

### Implementation

The scoring logic is centralized in `src/services/scoring.service.ts` making it easy to:
- Adjust weights by modifying a single configuration object
- Ensure consistent calculation across the application
- Test scoring logic independently

## Assumptions & Trade-offs

### Assumptions

1. **Unique Application IDs**: Auto-generated UUIDs ensure uniqueness without relying on MongoDB ObjectIDs
2. **Single Screening Per Application**: Each application can only be screened once (updates allowed)
3. **Multiple Evaluations**: Applications can receive evaluations from multiple evaluators
4. **Screening Required Before Evaluation**: Enforced at the service layer to maintain workflow integrity
5. **No Authentication**: The assessment focuses on architecture and workflow; authentication would be added via JWT/Passport in production
6. **User Roles**: Roles (screener/evaluator/admin) are assumed based on the ID provided, not enforced

### Trade-offs

1. **Reference vs Embedded Documents**:
   - **Chosen**: References between collections via `applicationId`
   - **Trade-off**: Requires joins but provides better data normalization and independent scaling
   - **Alternative**: Embedding screenings/evaluations in application documents would reduce queries but limit flexibility

2. **Validation Location**:
   - **Chosen**: DTO validation with class-validator decorators
   - **Trade-off**: Clear, declarative validation but requires separate validation layer
   - **Alternative**: Mongoose schema validation would be more coupled but reduce code duplication

3. **Scoring Calculation Timing**:
   - **Chosen**: Calculate `finalScore` on evaluation creation, store in database
   - **Trade-off**: Faster reads, potential inconsistency if weights change
   - **Alternative**: Calculate on-the-fly would be slower but always consistent with current weights

4. **Hard-coded Weights**:
   - **Chosen**: Weights centralized in ScoringService but not in database
   - **Trade-off**: Simple implementation, requires code change to adjust weights
   - **Alternative**: Database-stored configuration would be more flexible but add complexity

## Scalability Considerations

### Current Architecture Strengths

1. **Modular Design**: Each module can be scaled independently if extracted to microservices
2. **Database Indexing**: `applicationId` indexed on screenings and evaluations for fast lookups
3. **Stateless Services**: All services are stateless, allowing horizontal scaling
4. **MongoDB**: Document-based storage scales well for this use case

### Scaling Strategies

#### For 10,000+ Applications

1. **Database Optimization**:
   - Add compound indexes: `{ applicationId: 1, createdAt: -1 }`
   - Implement pagination on list endpoints
   - Use MongoDB Atlas for managed scaling

2. **Caching Layer**:
   - Redis cache for consolidated results (most expensive queries)
   - Cache invalidation on new evaluations
   - TTL-based cache for screening/evaluation lists

3. **Async Processing**:
   - Move score calculations to background jobs using Bull/BullMQ
   - Process batch operations asynchronously
   - Implement event-driven architecture for workflow transitions

#### For Multiple Programs

1. **Multi-tenancy**:
   - Add `programId` to all collections
   - Tenant-based data isolation
   - Program-specific weight configurations

2. **API Rate Limiting**:
   - Implement rate limiting per IP/user
   - Use Redis for distributed rate limiting

#### For High Availability

1. **Load Balancing**:
   - Multiple application instances behind load balancer
   - MongoDB replica set for database redundancy
   - Health check endpoints for orchestration

2. **Monitoring & Observability**:
   - Application Performance Monitoring (APM)
   - Structured logging with correlation IDs
   - Metrics collection (Prometheus/Grafana)

## Future Improvements

### High Priority

1. **Authentication & Authorization**:
   - JWT-based authentication
   - Role-based access control (RBAC)
   - Separate permissions for screeners, evaluators, admins

2. **Pagination & Filtering**:
   - Paginated list endpoints
   - Filter by status, date range, program
   - Sorting options

3. **Email Notifications**:
   - Notify applicants of status changes
   - Remind evaluators of pending reviews
   - Daily/weekly summary reports

4. **File Uploads**:
   - Support for attachments (pitch decks, documents)
   - Integration with S3/Azure Blob Storage
   - Virus scanning for uploaded files

### Medium Priority

5. **Advanced Scoring**:
   - Configurable weights per program
   - Historical weight versioning
   - Weighted criteria categories

6. **Workflow States**:
   - More granular status tracking
   - State machine for workflow transitions
   - Audit trail for all changes

7. **Batch Operations**:
   - Bulk screening/evaluation imports
   - CSV export of results
   - Background job processing

8. **Analytics Dashboard**:
   - Application funnel metrics
   - Evaluator performance statistics
   - Time-to-decision tracking

### Low Priority

9. **Real-time Updates**:
   - WebSocket support for live updates
   - Notifications when new applications arrive
   - Live dashboard for admins

10. **Machine Learning**:
    - Auto-screening based on historical data
    - Anomaly detection for evaluation scores
    - Recommendation system for evaluators

11. **API Versioning**:
    - Version endpoints (v1, v2)
    - Backwards compatibility
    - Deprecation strategy

12. **Internationalization**:
    - Multi-language support
    - Localized validation messages
    - Region-specific date/time formats

## License

This project is developed as part of a technical assessment.

---

**Questions or Issues?**

For support or questions about this implementation, please refer to the Swagger documentation at `/api` or review the inline code documentation.
