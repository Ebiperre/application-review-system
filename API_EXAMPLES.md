# API Examples & Testing Guide

This document provides practical examples for testing all API endpoints using curl or any HTTP client.

## Prerequisites

Make sure the application is running:
```bash
npm run start:dev
```

MongoDB should be available at `mongodb://localhost:27017/application-review`

## 1. Application Submission

### Submit a New Application

```bash
curl -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Alice Johnson",
    "email": "alice.johnson@example.com",
    "programName": "Innovation Accelerator 2025",
    "question1": "We are solving the problem of food waste in urban areas",
    "question2": "Our solution uses AI to connect restaurants with food banks",
    "question3": "Our target market is metropolitan cities with 1M+ population"
  }'
```

**Expected Response:**
```json
{
  "applicationId": "APP-XXXXXXXX",
  "fullName": "Alice Johnson",
  "email": "alice.johnson@example.com",
  "programName": "Innovation Accelerator 2025",
  "question1": "We are solving the problem of food waste in urban areas",
  "question2": "Our solution uses AI to connect restaurants with food banks",
  "question3": "Our target market is metropolitan cities with 1M+ population",
  "createdAt": "2025-01-20T10:30:00.000Z"
}
```

### Get All Applications

```bash
curl http://localhost:3000/applications
```

### Get Specific Application

```bash
curl http://localhost:3000/applications/APP-XXXXXXXX
```

## 2. Screening Workflow

### Get Applications Pending Screening

```bash
curl http://localhost:3000/screenings/pending
```

### Submit Screening Decision (Approve)

```bash
curl -X POST http://localhost:3000/screenings/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "status": "APPROVED",
    "comment": "Strong application with clear problem statement and innovative solution",
    "screenerId": "screener-001"
  }'
```

### Submit Screening Decision (Reject)

```bash
curl -X POST http://localhost:3000/screenings/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "status": "REJECTED",
    "comment": "Does not meet program requirements",
    "screenerId": "screener-002"
  }'
```

### Submit Screening Decision (Needs Clarification)

```bash
curl -X POST http://localhost:3000/screenings/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "status": "NEEDS_CLARIFICATION",
    "comment": "Please provide more details about the technical implementation",
    "screenerId": "screener-001"
  }'
```

### Update Screening Decision

```bash
curl -X PUT http://localhost:3000/screenings/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "status": "APPROVED",
    "comment": "Updated decision after clarification",
    "screenerId": "screener-001"
  }'
```

### Get Screening for Specific Application

```bash
curl http://localhost:3000/screenings/APP-XXXXXXXX
```

### Get All Approved Applications

```bash
curl http://localhost:3000/screenings/approved
```

### Get All Screenings

```bash
curl http://localhost:3000/screenings
```

## 3. Evaluation Workflow

### Get Approved Applications Ready for Evaluation

```bash
curl http://localhost:3000/evaluations/approved-applications
```

### Submit Evaluation (First Evaluator)

```bash
curl -X POST http://localhost:3000/evaluations/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.5,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.5,
    "teamCapacity": 3.5,
    "comment": "Excellent problem definition. Market analysis is thorough. Team could use more technical expertise.",
    "evaluatorId": "evaluator-001"
  }'
```

**Expected Response:**
```json
{
  "applicationId": "APP-XXXXXXXX",
  "problemClarity": 4.5,
  "solutionFeasibility": 4.0,
  "marketPotential": 4.5,
  "teamCapacity": 3.5,
  "comment": "Excellent problem definition. Market analysis is thorough. Team could use more technical expertise.",
  "evaluatorId": "evaluator-001",
  "finalScore": 4.2,
  "createdAt": "2025-01-20T11:00:00.000Z",
  "_id": "..."
}
```

### Submit Evaluation (Second Evaluator)

```bash
curl -X POST http://localhost:3000/evaluations/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.0,
    "solutionFeasibility": 3.5,
    "marketPotential": 4.0,
    "teamCapacity": 4.0,
    "comment": "Good application overall. Solution feasibility needs more validation.",
    "evaluatorId": "evaluator-002"
  }'
```

### Submit Evaluation (Third Evaluator)

```bash
curl -X POST http://localhost:3000/evaluations/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 5.0,
    "solutionFeasibility": 4.5,
    "marketPotential": 4.0,
    "teamCapacity": 4.5,
    "comment": "Outstanding application with strong team and clear vision.",
    "evaluatorId": "evaluator-003"
  }'
```

### Get All Evaluations for an Application

```bash
curl http://localhost:3000/evaluations/APP-XXXXXXXX
```

### Get Final Score for an Application

```bash
curl http://localhost:3000/evaluations/APP-XXXXXXXX/score
```

**Expected Response:**
```json
{
  "applicationId": "APP-XXXXXXXX",
  "finalScore": 4.13
}
```

### Get All Evaluations

```bash
curl http://localhost:3000/evaluations
```

## 4. Consolidated Results (Admin Dashboard)

### Get Consolidated Results for All Applications

```bash
curl http://localhost:3000/results
```

**Expected Response:**
```json
[
  {
    "applicationId": "APP-XXXXXXXX",
    "applicantDetails": {
      "fullName": "Alice Johnson",
      "email": "alice.johnson@example.com",
      "programName": "Innovation Accelerator 2025"
    },
    "submittedAt": "2025-01-20T10:30:00.000Z",
    "screening": {
      "status": "APPROVED",
      "comment": "Strong application with clear problem statement",
      "screenerId": "screener-001",
      "screenedAt": "2025-01-20T10:45:00.000Z"
    },
    "evaluationSummary": {
      "numberOfEvaluations": 3,
      "finalWeightedScore": 4.13,
      "perCriterionAverages": {
        "problemClarity": 4.5,
        "solutionFeasibility": 4.0,
        "marketPotential": 4.17,
        "teamCapacity": 4.0
      }
    }
  }
]
```

### Get Consolidated Result for Specific Application

```bash
curl http://localhost:3000/results/APP-XXXXXXXX
```

**Expected Response:**
```json
{
  "applicationId": "APP-XXXXXXXX",
  "applicantDetails": {
    "fullName": "Alice Johnson",
    "email": "alice.johnson@example.com",
    "programName": "Innovation Accelerator 2025",
    "question1": "We are solving the problem of food waste in urban areas",
    "question2": "Our solution uses AI to connect restaurants with food banks",
    "question3": "Our target market is metropolitan cities with 1M+ population"
  },
  "submittedAt": "2025-01-20T10:30:00.000Z",
  "screening": {
    "status": "APPROVED",
    "comment": "Strong application with clear problem statement",
    "screenerId": "screener-001",
    "screenedAt": "2025-01-20T10:45:00.000Z"
  },
  "evaluationSummary": {
    "numberOfEvaluations": 3,
    "finalWeightedScore": 4.13,
    "perCriterionAverages": {
      "problemClarity": 4.5,
      "solutionFeasibility": 4.0,
      "marketPotential": 4.17,
      "teamCapacity": 4.0
    },
    "evaluations": [
      {
        "evaluatorId": "evaluator-001",
        "scores": {
          "problemClarity": 4.5,
          "solutionFeasibility": 4.0,
          "marketPotential": 4.5,
          "teamCapacity": 3.5
        },
        "finalScore": 4.2,
        "comment": "Excellent problem definition...",
        "evaluatedAt": "2025-01-20T11:00:00.000Z"
      }
    ]
  }
}
```

## 5. Error Scenarios

### Invalid Email Format

```bash
curl -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Bob Smith",
    "email": "not-an-email",
    "programName": "Innovation Accelerator 2025",
    "question1": "Answer 1",
    "question2": "Answer 2",
    "question3": "Answer 3"
  }'
```

**Expected Response (400):**
```json
{
  "statusCode": 400,
  "message": ["email must be an email"],
  "error": "Bad Request"
}
```

### Missing Required Fields

```bash
curl -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Bob Smith",
    "email": "bob@example.com"
  }'
```

**Expected Response (400):**
```json
{
  "statusCode": 400,
  "message": [
    "programName should not be empty",
    "question1 should not be empty",
    "question2 should not be empty",
    "question3 should not be empty"
  ],
  "error": "Bad Request"
}
```

### Evaluation Before Screening

```bash
curl -X POST http://localhost:3000/evaluations/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.0,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.0,
    "teamCapacity": 4.0,
    "comment": "Good application",
    "evaluatorId": "evaluator-001"
  }'
```

**Expected Response (400):**
```json
{
  "statusCode": 400,
  "message": "Application must be screened before evaluation",
  "error": "Bad Request"
}
```

### Evaluation of Rejected Application

```bash
curl -X POST http://localhost:3000/evaluations/APP-REJECTED \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.0,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.0,
    "teamCapacity": 4.0,
    "comment": "Good application",
    "evaluatorId": "evaluator-001"
  }'
```

**Expected Response (400):**
```json
{
  "statusCode": 400,
  "message": "Application cannot be evaluated. Current screening status: REJECTED",
  "error": "Bad Request"
}
```

### Invalid Score Range

```bash
curl -X POST http://localhost:3000/evaluations/APP-XXXXXXXX \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 6.0,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.0,
    "teamCapacity": 4.0,
    "comment": "Good application",
    "evaluatorId": "evaluator-001"
  }'
```

**Expected Response (400):**
```json
{
  "statusCode": 400,
  "message": ["problemClarity must not be greater than 5"],
  "error": "Bad Request"
}
```

## 6. Complete Workflow Example

Here's a complete workflow from submission to final results:

```bash
# 1. Submit application
APP_ID=$(curl -s -X POST http://localhost:3000/applications \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Complete Test",
    "email": "test@example.com",
    "programName": "Test Program",
    "question1": "Answer 1",
    "question2": "Answer 2",
    "question3": "Answer 3"
  }' | jq -r '.applicationId')

echo "Created application: $APP_ID"

# 2. Screen the application
curl -X POST http://localhost:3000/screenings/$APP_ID \
  -H "Content-Type: application/json" \
  -d '{
    "status": "APPROVED",
    "comment": "Approved",
    "screenerId": "screener-001"
  }'

# 3. Add three evaluations
curl -X POST http://localhost:3000/evaluations/$APP_ID \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.5,
    "solutionFeasibility": 4.0,
    "marketPotential": 4.5,
    "teamCapacity": 3.5,
    "comment": "Good",
    "evaluatorId": "evaluator-001"
  }'

curl -X POST http://localhost:3000/evaluations/$APP_ID \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 4.0,
    "solutionFeasibility": 3.5,
    "marketPotential": 4.0,
    "teamCapacity": 4.0,
    "comment": "Good",
    "evaluatorId": "evaluator-002"
  }'

curl -X POST http://localhost:3000/evaluations/$APP_ID \
  -H "Content-Type: application/json" \
  -d '{
    "problemClarity": 5.0,
    "solutionFeasibility": 4.5,
    "marketPotential": 4.0,
    "teamCapacity": 4.5,
    "comment": "Excellent",
    "evaluatorId": "evaluator-003"
  }'

# 4. View final results
curl http://localhost:3000/results/$APP_ID | jq
```

## Swagger UI

For an interactive API documentation and testing interface, visit:

```
http://localhost:3000/api
```

This provides a graphical interface to test all endpoints with built-in validation and response examples.
