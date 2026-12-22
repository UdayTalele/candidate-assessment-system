# Candidate Assessment System (CAS) - Complete System Architecture

## Executive Summary

The Candidate Assessment System (CAS) is a full-stack, AI-powered technical assessment platform designed to automate the recruitment process through intelligent question generation, real-time evaluation, and comprehensive performance analytics. The system leverages modern web technologies, cloud services, and generative AI to provide a scalable solution for technical skill evaluation.

---

## 1. System Overview

### Purpose
CAS addresses critical challenges in technical recruitment:
- **Manual Effort**: Eliminates time-consuming question creation
- **Subjectivity**: Provides consistent, algorithm-based evaluation
- **Scalability**: Supports unlimited concurrent assessments
- **Insights**: Delivers detailed candidate profiling and analytics

### Key Value Propositions
✓ AI-generated, topic-specific assessments (25 questions per quiz)
✓ Real-time intelligent scoring and analysis
✓ Comprehensive candidate profiling with skill gap identification
✓ Admin-controlled configuration and analytics
✓ Secure, role-based access control
✓ Cloud-ready, responsive architecture

---

## 2. Technology Stack

### Frontend Stack
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | React.js | 19.2.3 | Component-based UI development |
| **Language** | TypeScript | 4.9.5 | Type-safe JavaScript |
| **Routing** | React Router | 7.11.0 | Client-side navigation |
| **HTTP Client** | Axios | 1.13.2 | API communication |
| **Authentication** | Firebase Auth | 12.7.0 | User authentication & session management |
| **Database** | Firebase Firestore | 12.7.0 | Real-time NoSQL database |
| **Styling** | CSS3 | Modern | Responsive design with animations |
| **Build Tool** | React Scripts | 5.0.1 | Development & production builds |
| **Testing** | React Testing Library | 16.3.1 | Component and integration testing |

### Backend Stack
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| **Framework** | FastAPI | 0.104.1 | Async Python web framework |
| **Server** | Uvicorn | 0.24.0 | ASGI application server |
| **Validation** | Pydantic | 2.5.0 | Data validation & serialization |
| **Language** | Python | 3.12.2 | Backend logic & AI service integration |
| **Environment** | python-dotenv | 1.0.0 | Environment variable management |
| **Multipart** | python-multipart | 0.0.6 | Form data handling |

### AI & External Services
| Service | Model | Purpose |
|---------|-------|---------|
| **Google Generative AI** | Gemma-3-27b-it | MCQ generation & content analysis |
| **Firebase** | Multiple services | Authentication, database, hosting |

### DevOps & Infrastructure
| Component | Tool | Purpose |
|-----------|------|---------|
| **Version Control** | Git | Source code management |
| **Authentication** | Firebase Authentication | User identity & session management |
| **Database** | Firebase Firestore | Document-based NoSQL storage |
| **Environment** | .env files | Secure credential management |
| **Deployment** | Local/Cloud | Development & production deployment |

---

## 3. System Architecture

### 3.1 High-Level Architecture Diagram

```
┌────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER (Browser)                      │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  React Application (SPA)                                     │  │
│  │  - Component-Based UI                                        │  │
│  │  - State Management (Context API)                            │  │
│  │  - Real-time Interactivity                                   │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                           │                                          │
│                           │ HTTP/HTTPS                               │
│                           ▼                                          │
└────────────────────────────────────────────────────────────────────┘
                            │
                            │
┌────────────────────────────────────────────────────────────────────┐
│                    API LAYER (FastAPI Backend)                      │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │  FastAPI Server (Uvicorn ASGI)                               │  │
│  │  - RESTful API Endpoints                                     │  │
│  │  - CORS Configuration                                        │  │
│  │  - Request/Response Validation (Pydantic)                    │  │
│  │  - Error Handling & Logging                                  │  │
│  └──────────────────────────────────────────────────────────────┘  │
│         │                    │                    │                 │
│         ▼                    ▼                    ▼                 │
│  ┌─────────────────┐ ┌─────────────────┐ ┌──────────────────┐     │
│  │  Quiz Routes    │ │ Question Store  │ │ Timer Settings   │     │
│  │  - Generate MCQ │ │ (Session Cache) │ │ Management       │     │
│  │  - Submit Ans   │ │                 │ │                  │     │
│  └─────────────────┘ └─────────────────┘ └──────────────────┘     │
│         │                    │                    │                 │
└─────────┼────────────────────┼────────────────────┼────────────────┘
          │                    │                    │
          ▼                    ▼                    ▼
┌──────────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER (Python)                         │
│                                                                    │
│  ┌─────────────────────────┐      ┌──────────────────────────┐  │
│  │  GeminiService          │      │  AssessmentService       │  │
│  │  - Question Generation  │      │  - Score Calculation     │  │
│  │  - Content Validation   │      │  - Level Classification  │  │
│  │  - Retry Logic          │      │  - Profile Generation    │  │
│  │  - Rate Limit Handling  │      │  - Study Recommendations │  │
│  └─────────────────────────┘      └──────────────────────────┘  │
│         │                                       │                  │
└─────────┼───────────────────────────────────────┼──────────────────┘
          │                                       │
          ▼                                       ▼
┌──────────────────────────────────────────────────────────────────┐
│                 EXTERNAL SERVICES & DATA LAYER                    │
│                                                                    │
│  ┌──────────────────────┐      ┌──────────────────────────────┐ │
│  │  Google Generative   │      │  Firebase Cloud Services     │ │
│  │  AI (Gemma-3)        │      │  - Authentication            │ │
│  │                      │      │  - Firestore Database        │ │
│  │  • Question Gen      │      │  - Real-time Sync            │ │
│  │  • Content Analysis  │      │  - User Management           │ │
│  │  • Prompt Eng        │      │  - Collection Storage:       │ │
│  │  • Response Parse    │      │    * users                   │ │
│  └──────────────────────┘      │    * quiz_results            │ │
│                                │    * assessments (optional)   │ │
│                                └──────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────┘
```

### 3.2 Request-Response Flow

```
1. USER AUTHENTICATION
   User → Firebase Auth → Browser Token → API Headers

2. QUIZ GENERATION FLOW
   User selects topic
        ↓
   Frontend: POST /api/generate-mcq {topic}
        ↓
   Backend: GeminiService generates 25 questions
        ↓
   Session key + timer created
        ↓
   Backend: Returns questions + session_key + timer_duration
        ↓
   Frontend: Displays quiz interface with timer

3. QUIZ SUBMISSION FLOW
   User completes quiz & submits
        ↓
   Frontend: POST /api/submit-answers {answers, session_key}
        ↓
   Backend: Validates session & answers
        ↓
   AssessmentService: Calculates score & profiling
        ↓
   Backend: Returns AssessmentResult with analytics
        ↓
   Frontend: Displays results + study materials
        ↓
   Browser: Saves to Firestore quiz_results collection
```

---

## 4. Component Architecture

### 4.1 Frontend Components (React)

#### Authentication Layer
```
AuthContext.tsx
├─ User State Management
├─ Authentication Status
├─ Role-based Access Control
└─ Session Management

LoginPage.tsx
├─ Login Form
├─ Sign-up Form
├─ Firebase Integration
└─ Error Handling
```

#### Core Assessment Components
```
TopicInput.tsx
├─ Topic Selection
├─ Quiz Initialization
├─ API Integration
└─ Loading States

QuizInterface.tsx
├─ Question Display
├─ Answer Selection
├─ Timer Management
├─ Progress Tracking
└─ Auto-submit on Timeout

ResultsPage.tsx
├─ Score Display
├─ Performance Level
├─ Study Materials
├─ Candidate Profile
└─ Skill Gap Analysis
```

#### Admin Components
```
AdminDashboard.tsx
├─ OverviewSection.tsx
│  ├─ Statistics
│  ├─ System Metrics
│  └─ Quick Actions
├─ UsersSection.tsx
│  ├─ User List
│  ├─ User Management
│  └─ Role Assignment
├─ AnalyticsSection.tsx
│  ├─ Performance Charts
│  ├─ Topic Analytics
│  └─ User Statistics
└─ SettingsSection
   ├─ Timer Configuration
   └─ System Settings
```

#### Utility Components
```
UserProfile.tsx
├─ User Information
├─ Assessment History
└─ Profile Management
```

### 4.2 Backend Components (Python/FastAPI)

#### Route Layer
```
routes/
└─ quiz.py
   ├─ POST /api/generate-mcq
   │  └─ Endpoint: Generate 25 MCQ questions
   ├─ POST /api/submit-answers
   │  └─ Endpoint: Evaluate answers & return results
   ├─ GET /api/timer-settings
   │  └─ Endpoint: Fetch timer configuration
   └─ POST /api/timer-settings
      └─ Endpoint: Update timer configuration
```

#### Service Layer
```
services/
├─ gemini_service.py
│  ├─ Class: GeminiService
│  ├─ Methods:
│  │  ├─ generate_mcq(topic)
│  │  │  └─ Generate 25 domain-specific questions
│  │  ├─ _retry_with_backoff(func, max_retries)
│  │  │  └─ Handle API rate limits with exponential backoff
│  │  └─ Prompt Engineering for comprehensive coverage
│  └─ Error Handling:
│     ├─ Quota exceeded recovery
│     ├─ Rate limit management
│     └─ Fallback question generation
│
└─ assessment_service.py
   ├─ Class: AssessmentService
   ├─ Methods:
   │  ├─ evaluate_answers(answers, correct_answers, topic)
   │  │  └─ Calculate score and metrics
   │  ├─ get_performance_level(percentage)
   │  │  └─ Classify: EXCELLENT/AVERAGE/BEGINNER
   │  ├─ generate_candidate_profile(topic, score, answers)
   │  │  └─ Identify skills, gaps, experience level
   │  ├─ get_study_materials(topic)
   │  │  └─ Recommend learning resources
   │  └─ calculate_score_details(score, total)
   │     └─ Determine performance metrics
   └─ Business Logic:
      ├─ Performance categorization
      ├─ Skill gap analysis
      └─ Personalized recommendations
```

#### Model/Schema Layer
```
models/
└─ schemas.py
   ├─ TopicRequest: Input validation
   ├─ MCQQuestion: Question structure
   ├─ MCQResponse: API response format
   ├─ AnswerRequest: Answer submission validation
   ├─ AssessmentResult: Evaluation results
   ├─ StudyMaterial: Learning resources
   ├─ CandidateProfile: Profile information
   └─ TimerSettings: Timer configuration
```

### 4.3 Data Models

#### Pydantic Models (Backend)
```typescript
// Question Model
MCQQuestion {
  question: string      // The question text
  options: string[]     // 4 answer options
  correct_answer: int   // 0-3 index of correct option
}

// Response Model
MCQResponse {
  questions: MCQQuestion[]
  session_key: string?  // For tracking user session
  timer_duration: int?  // Duration in minutes
}

// Assessment Result
AssessmentResult {
  score: int                              // Correct answers
  total: int                              // Total questions (25)
  percentage: float                       // Score percentage
  level: "EXCELLENT"|"AVERAGE"|"BEGINNER"
  message: string                         // Performance message
  study_materials: StudyMaterial         // Learning resources
  candidate_profile: CandidateProfile?   // Skill analysis
}

// Candidate Profile
CandidateProfile {
  strongest_skills: string[]              // Identified strengths
  experience_level: string                // Junior/Mid/Senior
  skill_gaps: string[]                    // Areas for improvement
  overall_assessment: string              // Summary assessment
}
```

#### Firestore Collections
```
Database: Firebase Firestore
├─ users/
│  ├─ uid (document ID)
│  ├─ username: string
│  ├─ email: string
│  ├─ role: "user"|"admin"
│  └─ createdAt: timestamp
│
└─ quiz_results/
   ├─ userId: string (reference to user)
   ├─ username: string
   ├─ topic: string
   ├─ score: number
   ├─ total: number (25)
   ├─ percentage: float
   ├─ level: string
   ├─ completedAt: timestamp
   ├─ studyMaterials: object
   │  ├─ youtube_channels: string[]
   │  ├─ free_courses: string[]
   │  ├─ reference_books: string[]
   │  └─ websites: string[]
   └─ candidateProfile: object
      ├─ strongest_skills: string[]
      ├─ experience_level: string
      ├─ skill_gaps: string[]
      └─ overall_assessment: string
```

---

## 5. Component Interaction Flows

### 5.1 Authentication Flow

```
┌──────────────┐
│  LoginPage   │
└──────┬───────┘
       │ User enters credentials
       ▼
┌──────────────────────────┐
│ Firebase Authentication  │
└──────┬───────────────────┘
       │ Success/Failure
       ▼
┌──────────────────────────┐
│  AuthContext Update      │
│  - Store user info       │
│  - Set authentication    │
│  - Manage session        │
└──────┬───────────────────┘
       │ User logged in
       ▼
┌──────────────────────────┐
│  Route to Dashboard      │
│  - User or Admin mode    │
└──────────────────────────┘
```

### 5.2 Assessment Generation & Submission Flow

```
USER INPUT PHASE
┌──────────────────┐
│  TopicInput      │
│  Component       │
└────────┬─────────┘
         │ Select topic (e.g., "React.js")
         ▼
┌──────────────────────────────────────────┐
│  Frontend API Call                       │
│  POST /api/generate-mcq                  │
│  {topic: "React.js"}                     │
└────────┬─────────────────────────────────┘
         │ HTTP Request
         ▼
┌──────────────────────────────────────────┐
│  Backend: QuizRoute.generate_mcq()       │
│  - Validate topic                        │
└────────┬─────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────┐
│  GeminiService.generate_mcq(topic)       │
│  - Create advanced prompt                │
│  - Call Gemma-3-27b model               │
│  - Parse JSON response                   │
│  - Return 25 questions                   │
└────────┬─────────────────────────────────┘
         │ Retry logic on quota errors
         ▼
┌──────────────────────────────────────────┐
│  Backend: Store Session Data             │
│  - session_key = topic_timestamp         │
│  - Store correct answers                 │
│  - Create timer settings                 │
└────────┬─────────────────────────────────┘
         │ Return response
         ▼
┌──────────────────────────────────────────┐
│  Frontend: QuizInterface                 │
│  - Display questions                     │
│  - Start timer countdown                 │
│  - Track selected answers                │
└────────┬─────────────────────────────────┘
         │ User answers questions
         │ Timer expires OR submit clicked
         ▼
ANSWER SUBMISSION PHASE
┌──────────────────────────────────────────┐
│  Frontend API Call                       │
│  POST /api/submit-answers                │
│  {topic, answers[], session_key}         │
└────────┬─────────────────────────────────┘
         │ HTTP Request
         ▼
┌──────────────────────────────────────────┐
│  Backend: QuizRoute.submit_answers()     │
│  - Retrieve stored answers               │
│  - Validate session key                  │
│  - Compare with user answers             │
└────────┬─────────────────────────────────┘
         │
         ▼
┌──────────────────────────────────────────┐
│  AssessmentService.evaluate_answers()   │
│  - Calculate score (correct/25)          │
│  - Calculate percentage                  │
│  - Determine performance level           │
│  - Generate candidate profile            │
│  - Get study recommendations             │
└────────┬─────────────────────────────────┘
         │ Return detailed results
         ▼
┌──────────────────────────────────────────┐
│  Frontend: ResultsPage                   │
│  - Display score & level                 │
│  - Show study materials                  │
│  - Display candidate profile             │
└────────┬─────────────────────────────────┘
         │ User views results
         │
         ▼
┌──────────────────────────────────────────┐
│  Frontend: Save to Firestore             │
│  - addDoc(quiz_results)                  │
│  - Store userId, topic, score, etc       │
│  - Create permanent record               │
└──────────────────────────────────────────┘
```

### 5.3 Admin Dashboard Flow

```
┌──────────────────────────┐
│  Admin Logs In           │
│  role = "admin"          │
└────────┬─────────────────┘
         │
         ▼
┌──────────────────────────┐
│  AdminDashboard          │
│  Component               │
└────────┬─────────────────┘
         │
    ┌────┴─────┬──────────┬────────────┐
    ▼          ▼          ▼            ▼
┌────────┐ ┌────────┐ ┌────────┐ ┌─────────┐
│Overview│ │ Users  │ │Analytics│ │Settings│
│Section │ │Section │ │Section │ │Section │
└────────┘ └────┬───┘ └────┬───┘ └────┬────┘
               │           │          │
               ▼           ▼          ▼
         ┌────────┐ ┌───────────┐ ┌──────────┐
         │Manage  │ │Query Quiz │ │Update    │
         │Users   │ │Results    │ │Timer     │
         └────────┘ │From DB    │ │Settings  │
                    └───────────┘ └──────────┘
```

---

## 6. Feature Breakdown

### 6.1 Question Generation System

**Prompt Engineering Strategy:**
```
Topic Analysis
    ↓
25-Question Distribution:
- 9 Core fundamentals
- 6 Related technologies/frameworks
- 3 Best practices & standards
- 2 Problem-solving scenarios
- 3 Integration scenarios
- 2 Performance & optimization

AI Processing:
- Gemma-3-27b-it model
- JSON parsing & validation
- Option randomization
- Correct answer marking

Quality Assurance:
- Validation of 25 questions
- Option completeness check
- Diversity verification
```

### 6.2 Assessment Evaluation System

**Scoring Logic:**
```
Raw Score = Correct Answers / 25 × 100

Performance Levels:
├─ EXCELLENT: ≥87.5% (22+ correct)
├─ AVERAGE: 50-87.4% (13-21 correct)
└─ BEGINNER: <50% (<13 correct)

Skill Profiling:
├─ Identify strongest skills (high-scoring topics)
├─ Estimate experience level
├─ Identify skill gaps
└─ Generate overall assessment
```

### 6.3 Study Material Recommendation System

```
Topic-Specific Recommendations:
├─ YouTube Channels (2-4 per topic)
├─ Free Online Courses (2-4 per topic)
├─ Reference Books (2-4 per topic)
└─ Websites (2-4 per topic)

Customization:
├─ Based on topic selection
├─ Prioritized by relevance
└─ Updated dynamically
```

### 6.4 Timer Management System

```
Configuration (Admin):
├─ Default: 30 minutes
├─ Configurable per topic
└─ Stored in TimerSettings

Display (User):
├─ Real-time countdown
├─ Visual warnings
│  ├─ 5 minutes remaining
│  ├─ 1 minute remaining
│  └─ Color changes
└─ Auto-submit on timeout
```

---

## 7. Data Flow Diagrams

### 7.1 Data Validation Pipeline

```
User Input
    ↓
[Frontend Validation]
- Type checking (TypeScript)
- Form validation
- Range validation
    ↓
HTTP Request
    ↓
[Pydantic Validation]
- Schema validation
- Type coercion
- Constraint checking
    ↓
Service Layer Processing
    ↓
[Backend Validation]
- Business logic checks
- Database constraints
    ↓
Response Generation
    ↓
[Response Validation]
- Pydantic serialization
- Type conversion
    ↓
HTTP Response
    ↓
[Frontend Processing]
- Type casting
- State updates
- UI rendering
```

### 7.2 Question Generation Pipeline

```
Topic Input
    ↓
Prompt Engineering
├─ Instruction: Act as HR interviewer
├─ Topic context
├─ Category breakdown (9-6-3-2-3-2)
├─ Format specification (JSON)
└─ Examples for coverage
    ↓
API Call to Gemma-3-27b-it
    ↓
Response Parsing
├─ Extract JSON
├─ Validate question count
├─ Verify option count
└─ Confirm correct answers
    ↓
Session Storage
├─ Generate session_key
├─ Store answers array
├─ Store full questions
└─ Set expiry time (optional)
    ↓
Return to Frontend
├─ Questions (without answers)
├─ Session key
└─ Timer duration
```

---

## 8. Security Architecture

### 8.1 Authentication & Authorization

```
Login Flow:
User Credentials
    ↓
Firebase Authentication
├─ Hash password (Firebase handles)
├─ Verify email
└─ Generate JWT token
    ↓
Token Storage
├─ localStorage (browser)
├─ Sent in API headers
└─ Validated on backend
    ↓
Role-Based Access Control
├─ User role check
├─ Route protection
└─ Feature access control
```

### 8.2 Data Security

```
Frontend:
├─ No sensitive data in localStorage
├─ HTTPS-only communication
├─ XSS prevention via React escaping
└─ CSRF token in forms

Backend:
├─ Environment variables for secrets
├─ Input validation & sanitization
├─ CORS configuration
├─ Rate limiting (on third-party APIs)
└─ Session validation

Database (Firestore):
├─ Firebase security rules
├─ User-level data isolation
├─ Role-based access control
└─ Encrypted at rest
```

### 8.3 API Security

```
CORS Configuration:
- Allowed origins: localhost:3000, 3001, 3002
- Allowed methods: GET, POST, PUT, DELETE
- Allowed headers: *
- Credentials: enabled

Rate Limiting:
- Gemini API: Built-in quota management
- Retry logic: Exponential backoff (5s, 10s, 20s)
- Error handling: Graceful degradation

Environment Protection:
- GEMINI_API_KEY: .env file
- Firebase config: frontend/src/firebase.ts
- .gitignore: Secrets excluded from VCS
```

---

## 9. Performance Optimization

### 9.1 Frontend Optimizations

```
React Component Optimization:
├─ Memoization: React.memo() for expensive components
├─ Lazy Loading: Code splitting with React.lazy()
├─ State Management:
│  ├─ Context API (avoid prop drilling)
│  ├─ Local state for UI-only data
│  └─ Separation of concerns
├─ Caching:
│  ├─ localStorage for auth token
│  └─ Session data in component state
└─ Rendering:
   ├─ Conditional rendering
   ├─ Virtual lists (if needed)
   └─ Debouncing/throttling for events

Build Optimization:
├─ Production builds (React Scripts)
├─ Tree shaking: Unused code removal
├─ Minification: Code compression
├─ Source maps: Debug in production
└─ Asset optimization: Image compression
```

### 9.2 Backend Optimizations

```
Async Processing:
├─ async/await patterns throughout
├─ FastAPI built-in async support
├─ Non-blocking I/O operations
└─ Concurrent request handling

Caching Strategies:
├─ Session storage (questions_store)
├─ Timer settings caching
├─ Question reuse (if same topic)
└─ Response caching (where appropriate)

Database Optimization:
├─ Indexed queries on Firestore
├─ Minimal document reads
├─ Batch operations where possible
└─ Proper denormalization

API Optimization:
├─ Response compression
├─ Minimal payload sizes
├─ Efficient serialization
└─ Connection pooling (Firebase handles)
```

### 9.3 AI Service Optimization

```
Gemini API Optimization:
├─ Prompt optimization
│  ├─ Concise instructions
│  ├─ Clear format specification
│  └─ Relevant examples
├─ Retry logic:
│  ├─ Exponential backoff
│  ├─ Max 3 retries
│  └─ 5s base wait time
├─ Error handling:
│  ├─ Quota management
│  ├─ Rate limit handling
│  └─ Fallback strategies
└─ Response caching:
   ├─ Store generated questions
   └─ Reuse if topic repeated
```

---

## 10. API Specification

### 10.1 REST Endpoints

#### Generate MCQ Endpoint
```
POST /api/generate-mcq
Content-Type: application/json

Request:
{
  "topic": "React.js"
}

Response (200 OK):
{
  "questions": [
    {
      "question": "What is React?",
      "options": ["...", "...", "...", "..."],
      "correct_answer": 0
    },
    ...
  ],
  "session_key": "React.js_1707043200",
  "timer_duration": 30
}

Errors:
- 400: Bad request (missing topic)
- 500: AI service error or timeout
```

#### Submit Answers Endpoint
```
POST /api/submit-answers
Content-Type: application/json

Request:
{
  "topic": "React.js",
  "answers": [0, 2, 1, ...],
  "session_key": "React.js_1707043200"
}

Response (200 OK):
{
  "score": 22,
  "total": 25,
  "percentage": 88.0,
  "level": "EXCELLENT",
  "message": "Excellent performance! You have a strong understanding...",
  "study_materials": {
    "youtube_channels": [...],
    "free_courses": [...],
    "reference_books": [...],
    "websites": [...]
  },
  "candidate_profile": {
    "strongest_skills": ["Components", "Hooks"],
    "experience_level": "Senior",
    "skill_gaps": ["Performance optimization"],
    "overall_assessment": "..."
  }
}

Errors:
- 400: Invalid session or answers format
- 404: Session not found
- 500: Evaluation error
```

#### Timer Settings Endpoints
```
GET /api/timer-settings
Response: {"duration_minutes": 30}

POST /api/timer-settings
Request: {"duration_minutes": 45}
Response: {"success": true, "duration_minutes": 45}
```

---

## 11. Deployment Architecture

### 11.1 Development Environment

```
Local Development Setup:
├─ Frontend:
│  ├─ npm start (React dev server on :3000)
│  ├─ Hot module reloading
│  ├─ Browser dev tools
│  └─ Source maps enabled
├─ Backend:
│  ├─ python -m uvicorn app.main:app --reload (on :8000)
│  ├─ FastAPI auto-reload
│  ├─ Interactive API docs (/docs)
│  └─ PostgreSQL/Firestore (local emulator optional)
└─ Environment:
   ├─ .env file (local config)
   ├─ Python virtual environment
   ├─ Node.js modules
   └─ Firebase credentials (local)
```

### 11.2 Production Deployment

```
Frontend Deployment:
├─ Build: npm run build
├─ Output: build/ directory (static)
├─ Deployment options:
│  ├─ Firebase Hosting
│  ├─ Vercel/Netlify
│  ├─ AWS S3 + CloudFront
│  └─ Self-hosted Nginx
└─ Configuration:
   ├─ Production API URL
   ├─ Firebase config (prod)
   └─ Environment variables

Backend Deployment:
├─ Containerization: Docker (optional)
├─ Deployment options:
│  ├─ Heroku
│  ├─ AWS EC2/ECS
│  ├─ Google Cloud Run
│  ├─ DigitalOcean
│  └─ Self-hosted (VPS)
└─ Configuration:
   ├─ Environment variables (prod secrets)
   ├─ CORS configuration (prod domain)
   ├─ Database connection (Firestore)
   └─ AI API credentials (Gemini)

Database & Services:
├─ Firebase Firestore (cloud)
├─ Firebase Authentication
├─ Google Generative AI (Gemini API)
└─ SSL/TLS certificates
```

---

## 12. System Interactions Matrix

| Component | Interacts With | Method | Purpose |
|-----------|---|---|---|
| LoginPage | Firebase Auth | REST API | User authentication |
| AuthContext | Firebase Auth | JWT Token | Session management |
| TopicInput | Quiz API | POST /generate-mcq | Question generation |
| QuizInterface | Frontend State | React State | Answer tracking |
| QuizInterface | Timer | setInterval | Countdown timer |
| ResultsPage | Quiz API | Response data | Display results |
| ResultsPage | Firestore | addDoc | Save quiz results |
| AdminDashboard | Firestore | Query | Fetch user & quiz data |
| Backend Routes | GeminiService | Method calls | Question generation |
| Backend Routes | AssessmentService | Method calls | Score calculation |
| GeminiService | Gemini API | REST API | AI question generation |
| AssessmentService | Firestore (indirect) | Processed data | Analytics preparation |
| Frontend Components | API Layer | Axios | HTTP communication |
| All Frontend | React Router | Navigation | Route management |

---

## 13. Technology Decision Rationale

### Frontend: React.js
✓ **Component Reusability**: Build encapsulated components that manage state
✓ **Unidirectional Data Flow**: Easy to trace and debug
✓ **TypeScript Support**: Type safety prevents runtime errors
✓ **Large Ecosystem**: Rich library support (React Router, Axios, etc.)
✓ **Developer Experience**: Fast development with hot reloading

### Backend: FastAPI
✓ **Modern Python Framework**: Async/await native support
✓ **Type Hints**: Automatic validation with Pydantic
✓ **Auto-Documentation**: Swagger/OpenAPI docs built-in
✓ **Performance**: One of fastest Python frameworks
✓ **Developer Friendly**: Minimal boilerplate code

### Database: Firebase Firestore
✓ **Real-time Sync**: Live updates across clients
✓ **Scalability**: Automatic scaling without infrastructure management
✓ **Security**: Granular security rules
✓ **Integrated Auth**: Firebase Authentication built-in
✓ **NoSQL Flexibility**: Document-based storage for varied data

### AI: Google Generative AI (Gemma-3-27b-it)
✓ **Advanced Capabilities**: Understands complex technical questions
✓ **JSON Support**: Native JSON parsing in responses
✓ **API Reliability**: Google's infrastructure
✓ **Cost Effective**: Pay-per-request pricing
✓ **Consistent Quality**: Reliable output for assessments

---

## 14. Scalability Considerations

### Horizontal Scaling
```
Load Balancer
    │
    ├── Backend Instance 1
    ├── Backend Instance 2
    └── Backend Instance N
    
    All connected to:
    - Shared Firestore (scales automatically)
    - Shared Gemini API (rate limiting)
```

### Vertical Scaling
```
Database: Firestore auto-scaling
Compute: Backend can use larger instances
Storage: CDN for static frontend assets
Caching: Redis/Memcached for expensive operations
```

### Optimization for Scale
```
Frontend:
- Code splitting for lazy loading
- CDN distribution globally
- Caching headers for static assets
- Image optimization

Backend:
- Connection pooling to Firestore
- Request caching for repeated queries
- Async processing for heavy tasks
- Rate limiting to prevent abuse

Database:
- Composite indexes for complex queries
- Data retention policies
- Archiving old quiz results
- Sharding (if needed)
```

---

## 15. Monitoring & Logging

### Frontend Monitoring
```
Performance Metrics:
- Page load time
- Component render times
- API response times
- User interaction latency

Tools:
- React DevTools (development)
- Browser Performance API
- Custom logging
- Sentry (error tracking)
```

### Backend Monitoring
```
Application Metrics:
- API response times
- Error rates
- Request throughput
- Database query times

Tools:
- FastAPI logging
- Application performance monitoring (APM)
- Error tracking (Sentry)
- Log aggregation (ELK, Splunk)
```

### Business Metrics
```
Key Performance Indicators:
- Assessment completion rates
- Average performance scores
- Topic popularity
- User engagement
- Time to complete assessment
```

---

## 16. Future Architecture Enhancements

### Phase 2 Features
```
Mobile Application:
├─ React Native app
├─ Offline capability
└─ Push notifications

Advanced Analytics:
├─ Machine learning for difficulty assessment
├─ Personalized learning paths
├─ Predictive performance analysis
└─ Comparative benchmarking

Microservices:
├─ Separate services for different domains
├─ Event-driven architecture
├─ Message queues (RabbitMQ/Kafka)
└─ Independent scaling per service
```

### Infrastructure Improvements
```
Containerization:
├─ Docker for consistency
├─ Docker Compose for local dev
├─ Kubernetes for production (optional)

CI/CD Pipeline:
├─ GitHub Actions for automation
├─ Automated testing on PR
├─ Staging environment
├─ Blue-green deployments

Observability:
├─ Distributed tracing
├─ Comprehensive logging
├─ Custom dashboards
└─ Alerts & notifications
```

---

## 17. System Resilience

### Fault Tolerance

```
Frontend Failures:
├─ Graceful error messages
├─ Retry logic for API calls
├─ Offline mode (with service worker)
└─ Local state recovery

Backend Failures:
├─ Health check endpoints
├─ Automatic restart capabilities
├─ Circuit breaker pattern (for external APIs)
└─ Graceful degradation

Database Failures:
├─ Firebase backup & restore
├─ Firestore automatic replication
├─ Data redundancy
└─ Recovery procedures

AI Service Failures:
├─ Retry with exponential backoff
├─ Fallback questions database
├─ Graceful error handling
└─ User notification
```

---

## Conclusion

The Candidate Assessment System represents a comprehensive, modern solution for technical skill evaluation. Its architecture effectively combines:

- **Frontend Excellence**: React.js with TypeScript for robust, type-safe UI
- **Backend Power**: FastAPI for high-performance, async API handling
- **AI Integration**: Google Generative AI for intelligent question generation
- **Cloud Infrastructure**: Firebase for scalable, managed backend services
- **Security First**: Built-in authentication, authorization, and data protection

The modular, component-based design ensures:
- **Maintainability**: Clear separation of concerns
- **Scalability**: Horizontal and vertical scaling support
- **Extensibility**: Easy addition of new features
- **Reliability**: Error handling and recovery mechanisms

This architecture provides a solid foundation for growth, supporting hundreds of concurrent assessments while maintaining performance and user experience standards.

