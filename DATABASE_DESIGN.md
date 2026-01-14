# HireNow Database Schema Documentation

## Overview

This document describes the comprehensive database schema for the HireNow hiring platform. The schema is designed to support a full-featured ATS (Applicant Tracking System) with AI-powered assessments, live interviews, proctoring, and alumni management.

## Design Principles

### 1. Multi-Tenancy
- **Organization-based isolation**: All major entities are tied to an `organizationId`
- **Data segregation**: Queries automatically filter by organization
- **Scalability**: Supports unlimited organizations on a single database

### 2. Soft Deletes
- Key entities include `deletedAt` field for soft deletion
- Enables data recovery and audit compliance
- Queries filter out soft-deleted records by default

### 3. Comprehensive Indexing
- Primary access patterns indexed (organizationId, status, dates)
- Search-optimized fields (email, title, timestamps)
- Performance-focused for large datasets

### 4. Flexible Data Structures
- JSON fields for variable data (skills, settings, metadata)
- Avoids over-normalization where flexibility is needed
- Type-safe with TypeScript on application layer

### 5. Audit Trail
- All entities have `createdAt` and `updatedAt`
- Activity model tracks all major actions
- Enables full audit history and compliance

---

## Entity Breakdown

### Core Entities

#### Organization
Multi-tenant root entity for company isolation.

**Key Relationships:**
- Has many Users, Jobs, Candidates, Assessments, Employees
- One-to-many with all major entities

**Fields of Note:**
- `slug`: Unique identifier for URLs (e.g., techcorp.hirenow.com)
- `settings`: JSON for org-level configuration
- `deletedAt`: Soft delete support

#### User
Platform users (HR admins, recruiters, interviewers).

**Key Relationships:**
- Belongs to Organization
- Can conduct many Interviews
- Creates Notes and Activities

**Fields of Note:**
- `role`: Enum (ADMIN, RECRUITER, INTERVIEWER, MEMBER)
- `isActive`: For access control
- `emailVerified`: Security flag

#### Candidate
Job applicants (separate from User for data modeling).

**Design Decision**: Separate from User model because:
- Different data structure (resumes, portfolios, etc.)
- Different access patterns
- Candidates may not have platform accounts
- Enables better multi-tenant isolation

**Key Relationships:**
- Belongs to Organization
- Has many Applications (one per job)
- Has many AssessmentSubmissions
- Has many Notes and Activities

**Fields of Note:**
- `skills`: JSON array for flexible skill tracking
- `overallScore`, `technicalScore`, `culturalScore`: AI-computed scores
- `source`: Track where candidate came from
- `referredBy`: Employee referral tracking

---

### Job & Application Pipeline

#### Job
Open positions within an organization.

**Key Relationships:**
- Belongs to Organization
- Has many Applications

**Fields of Note:**
- `type`: Enum (FULL_TIME, PART_TIME, CONTRACT, etc.)
- `locationType`: Enum (REMOTE, HYBRID, ONSITE)
- `requirements`, `benefits`, `skills`: JSON arrays
- `applications`: Denormalized count for performance
- `recruiterId`, `hiringManagerId`: Assignment tracking

#### Application
Links a Candidate to a Job with status tracking.

**Key Relationships:**
- Belongs to Job and Candidate (composite unique)
- Has many Interviews
- Has many AssessmentSubmissions
- Has many Notes and Activities

**Fields of Note:**
- `status`: Enum with full pipeline (APPLIED → SCREENING → ASSESSMENT → INTERVIEW → OFFER → HIRED/REJECTED)
- Status-specific timestamps (`screenedAt`, `interviewAt`, `offeredAt`, `hiredAt`, `rejectedAt`)
- `aiScore` vs `manualScore`: Separate AI and human evaluation
- `rejectionReason`: Track why candidates were rejected

**Unique Constraint**: `[jobId, candidateId]` - One application per candidate per job

---

### Interview System

#### Interview
Scheduled or completed interview sessions.

**Key Relationships:**
- Belongs to Application
- Belongs to User (interviewer)
- Has many Evaluations, AIInsights, LiveSessions, Transcripts

**Fields of Note:**
- `type`: Enum (PHONE_SCREEN, TECHNICAL, BEHAVIORAL, etc.)
- `status`: Enum (SCHEDULED, IN_PROGRESS, COMPLETED, CANCELLED, NO_SHOW)
- `overallRating`: 1-5 stars
- `recommendation`: String enum ("STRONG_YES", "YES", "MAYBE", "NO", "STRONG_NO")
- Status timestamps (`startedAt`, `completedAt`, `cancelledAt`)

#### InterviewEvaluation
Category-specific ratings for an interview.

**Design Pattern**: Multiple evaluations per interview for different categories.

**Fields of Note:**
- `category`: String (e.g., "Technical Skills", "Problem Solving")
- `rating`: 1-5 scale
- `notes`: Detailed feedback

**Use Case**: Enables detailed scorecard with multiple dimensions

#### AIInsight
AI-generated analysis of interview performance.

**Fields of Note:**
- `confidenceScore`, `technicalDepth`, `communicationScore`: 0-100 metrics
- `keyStrengths`, `areasToExplore`, `redFlags`: JSON arrays
- `suggestedQuestions`: AI-generated follow-up questions
- `summary`: Text summary

**Integration Point**: Connected to AI services (OpenAI, Anthropic, custom models)

#### InterviewTranscript
Speech-to-text transcription of interview.

**Fields of Note:**
- `content`: JSON array of transcript segments
  ```json
  [
    { "speaker": "interviewer", "text": "...", "timestamp": 123 },
    { "speaker": "candidate", "text": "...", "timestamp": 145 }
  ]
  ```
- `language`: For multi-language support
- `duration`: Total interview length

---

### Live Session (Real-time Interview Tracking)

#### LiveSession
Active interview session state.

**Design Decision**: Separate from Interview for:
- Real-time state tracking
- Performance (frequent updates)
- Historical interviews don't need session data

**Key Relationships:**
- Belongs to Interview
- Has many CodeSubmissions, ProctoringEvents, SessionMetrics

**Fields of Note:**
- `isActive`: Current session flag
- Video status flags (`candidateVideoOn`, `candidateMuted`, etc.)
- `currentTab`: Track which interface tab is active
- `activeQuestion`: Current question being discussed

#### CodeSubmission
Code submitted during live coding arena.

**Fields of Note:**
- `language`: CodingLanguage enum
- `code`, `input`, `output`: Execution details
- `executionTime`, `memoryUsed`: Performance metrics
- `testCasesPassed`, `testCasesTotal`: Test results
- `codeQualityScore`, `complexity`, `issues`: AI analysis

**Use Case**: Track all code submissions for evaluation and plagiarism detection

#### ProctoringEvent
Suspicious activity detected during interview/assessment.

**Fields of Note:**
- `type`: Enum (FACE_NOT_DETECTED, MULTIPLE_FACES, TAB_SWITCH, COPY_PASTE, etc.)
- `status`: Enum (CLEAR, WARNING, ALERT)
- `metadata`: JSON for additional context
- `screenshotUrl`: Evidence capture

**Integration Point**: Computer vision and browser monitoring APIs

#### SessionMetric
Time-series metrics during live session.

**Design Pattern**: Time-series data for charts/graphs.

**Fields of Note:**
- `metricType`: String (e.g., "confidence", "engagement")
- `value`: Numeric metric value
- `timestamp`: For time-series visualization

---

### Assessment System

#### Assessment
Test/quiz template with configuration.

**Key Relationships:**
- Belongs to Organization
- Has many Sections
- Has many Submissions

**Fields of Note:**
- `duration`: Time limit in minutes
- `passingScore`: 0-100 threshold
- `status`: Enum (DRAFT, PUBLISHED, ARCHIVED)
- Boolean settings (`shuffleQuestions`, `showResults`, `allowReview`, `proctoringEnabled`)
- `instructions`: Markdown/HTML instructions

#### AssessmentSection
Groups questions within an assessment.

**Design Decision**: Sections for organization (e.g., "JavaScript Basics", "System Design").

**Fields of Note:**
- `order`: Display sequence
- Has many Questions

#### Question
Individual assessment question (polymorphic).

**Design Pattern**: Polymorphic - supports multiple question types.

**Key Relationships:**
- Belongs to Section
- Has many MCQOptions (if MCQ)
- Has many TestCases (if CODING)
- Has many CandidateAnswers

**Fields of Note:**
- `type`: Enum (MCQ, CODING, TEXT)
- `points`: Scoring weight
- `order`: Display sequence
- MCQ-specific: `multipleCorrect` boolean
- Coding-specific: `language`, `starterCode`, `solution`
- Metadata: `tags`, `difficulty`

#### MCQOption
Multiple choice answer option.

**Fields of Note:**
- `text`: Option text
- `isCorrect`: Correct answer flag
- `explanation`: Shown after submission
- `order`: Display sequence

#### TestCase
Test case for coding questions.

**Fields of Note:**
- `input`, `expectedOutput`: Test case data
- `isHidden`: Hidden test cases not shown to candidate
- `order`: Execution sequence

#### AssessmentSubmission
Candidate's attempt at an assessment.

**Key Relationships:**
- Belongs to Assessment, Candidate, Application
- Has many CandidateAnswers

**Fields of Note:**
- `status`: Enum (NOT_STARTED, IN_PROGRESS, SUBMITTED, EVALUATED, EXPIRED)
- Timing: `startedAt`, `submittedAt`, `expiresAt`
- Scoring: `totalScore`, `pointsEarned`, `pointsTotal`
- Proctoring: `proctoringFlags`, `suspiciousEvents` (JSON)
- `passed`: Boolean result
- `percentile`: Relative performance

**Unique Constraint**: `[assessmentId, candidateId]` - One submission per candidate per assessment

#### CandidateAnswer
Single answer to a question.

**Design Pattern**: Polymorphic answer storage based on question type.

**Fields of Note:**
- `answerText`: For TEXT questions
- `selectedOptions`: JSON array of option IDs for MCQ
- `code`: For CODING questions
- Evaluation: `isCorrect`, `pointsEarned`
- Coding-specific: `executionOutput`, `testCasesPassed`, `testCasesTotal`
- `timeSpent`: Per-question timing

---

### Employee / Alumni System

#### Employee
Hired candidates (alumni network).

**Design Decision**: Separate from Candidate because:
- Different lifecycle (now an employee)
- Referral tracking
- Different permissions and access

**Key Relationships:**
- Belongs to Organization
- Has many Referrals

**Fields of Note:**
- `employeeId`: Company's internal employee ID
- `hiredDate`: When they joined
- `applicationId`: Link back to original application
- `referralCount`: Denormalized for performance
- `isActive`: Track if still employed
- `leftDate`: Exit tracking

**Unique Constraint**: `[email, organizationId]`

#### Referral
Employee referrals for open positions.

**Key Relationships:**
- Belongs to Employee (referrer)

**Fields of Note:**
- Referred candidate details (email, name, phone)
- `jobTitle`: Position referred for
- `status`: String ("pending", "hired", "rejected")
- Timestamps: `appliedAt`, `hiredAt`

---

### Notes & Activity (Audit Trail)

#### Note
Internal notes on candidates or applications.

**Design Pattern**: Polymorphic - can attach to Candidate or Application.

**Key Relationships:**
- Can belong to Candidate OR Application
- Belongs to User (author)

**Fields of Note:**
- `content`: Text content
- `isPrivate`: Visibility flag
- Timestamps for tracking

**Use Case**: HR team collaboration and record-keeping

#### Activity
Audit log of all actions in the system.

**Design Pattern**: Polymorphic activity stream.

**Key Relationships:**
- Belongs to Organization (always)
- Can relate to Candidate, Application, Interview, Job
- Belongs to User (actor)

**Fields of Note:**
- `type`: Enum (APPLICATION_CREATED, STATUS_CHANGED, EMAIL_SENT, etc.)
- `description`: Human-readable action description
- `metadata`: JSON for additional context
- `timestamp`: When action occurred

**Use Case**:
- Audit compliance
- Activity feeds
- Analytics
- Debugging

---

### Settings & Configuration

#### NotificationPreference
Per-user notification settings.

**Key Relationships:**
- Belongs to User

**Fields of Note:**
- `type`: Enum (APPLICATION, INTERVIEW, ASSESSMENT, OFFER, SYSTEM)
- Channel flags: `emailEnabled`, `smsEnabled`, `pushEnabled`

**Unique Constraint**: `[userId, type]` - One preference per notification type per user

#### IntegrationConfig
Third-party service integrations.

**Key Relationships:**
- Belongs to Organization

**Fields of Note:**
- `type`: Enum (EMAIL, CALENDAR, VIDEO_MEETING, ATS, SLACK, TEAMS)
- `name`: Specific service (e.g., "Gmail", "Zoom")
- `config`: JSON (encrypted in application layer)
- `isActive`: Toggle integration
- `lastSyncAt`: Track sync status

**Unique Constraint**: `[organizationId, type, name]`

**Security Note**: Encrypt `config` field at application layer before storing.

---

## Key Relationships & Data Flow

### Hiring Pipeline Flow
```
Candidate → Application → Interview → AIInsight
                ↓              ↓
         AssessmentSubmission  LiveSession → CodeSubmission
                                    ↓             ↓
                              ProctoringEvent  SessionMetric
```

### Assessment Flow
```
Assessment → AssessmentSection → Question → MCQOption/TestCase
                                      ↓
                           AssessmentSubmission → CandidateAnswer
```

### Organization Hierarchy
```
Organization → User (HR/Recruiter/Interviewer)
           → Job → Application → Interview
           → Candidate → Application
           → Assessment
           → Employee → Referral
```

---

## Indexes Strategy

### Performance-Critical Indexes

1. **Multi-tenant queries**: `organizationId` indexed on all org-scoped tables
2. **Status filtering**: `status` fields indexed (Job, Application, Interview, Assessment)
3. **Time-based queries**: All timestamp fields indexed
4. **Search operations**: `email`, `title`, `name` fields indexed
5. **Foreign keys**: All relation fields automatically indexed
6. **Soft deletes**: `deletedAt` indexed for efficient filtering

### Composite Indexes (Future Optimization)

Consider adding composite indexes for frequent query patterns:
```prisma
@@index([organizationId, status, createdAt])  // Application pipeline queries
@@index([candidateId, status])                // Candidate application history
@@index([interviewerId, scheduledAt])         // Interviewer schedule
```

---

## Scalability Considerations

### Horizontal Scaling
- **Organization-based sharding**: Can shard by `organizationId`
- **Read replicas**: Time-series data (Activity, SessionMetric) can use read replicas
- **Caching layer**: Redis for frequently accessed data (job listings, candidate profiles)

### Denormalization Opportunities
- `Job.applications` count (already included)
- `Employee.referralCount` (already included)
- Candidate aggregate scores (already included)

### Archive Strategy
- Move old interviews (>1 year) to archive tables
- Move completed assessments to cold storage
- Keep Activity records in time-series database (InfluxDB, TimescaleDB)

### Performance Optimization
1. **Pagination**: Use cursor-based pagination for large lists
2. **Eager loading**: Use Prisma `include` judiciously
3. **Select specific fields**: Don't fetch `@db.Text` fields unless needed
4. **Background jobs**:
   - AI scoring (AssessmentSubmission, Interview)
   - Email notifications
   - Report generation

---

## Data Integrity Rules

### Cascade Deletes
- Interview → InterviewEvaluation, AIInsight, LiveSession (CASCADE)
- LiveSession → CodeSubmission, ProctoringEvent, SessionMetric (CASCADE)
- Assessment → Section → Question → MCQOption/TestCase (CASCADE)
- AssessmentSubmission → CandidateAnswer (CASCADE)

**Rationale**: Child records have no meaning without parent.

### No Cascade (Preserve Data)
- Organization → User, Job, Candidate (NO CASCADE)
- Application → Interview, AssessmentSubmission (NO CASCADE)

**Rationale**: Preserve audit trail even if parent is soft-deleted.

### Unique Constraints
- `Organization.slug`: For subdomain routing
- `User.email`: Global uniqueness
- `Candidate.[email, organizationId]`: Per-org uniqueness
- `Application.[jobId, candidateId]`: One application per job
- `AssessmentSubmission.[assessmentId, candidateId]`: One submission per assessment

---

## Security Considerations

### Row-Level Security (RLS)
Implement at application layer (Prisma middleware):
- Filter all queries by `organizationId`
- Users can only access their organization's data
- Admins have broader access

### Sensitive Data
Fields requiring encryption:
- `User.password`: Hash with bcrypt (strength 12)
- `IntegrationConfig.config`: Encrypt before storage
- Consider encrypting: `Candidate.resumeUrl`, `Interview.recordingUrl`

### PII (Personal Identifiable Information)
- Candidate: email, phone, resume, portfolios
- User: email, phone
- Comply with GDPR/CCPA: Support data export and deletion

### Access Control
Implement role-based access control (RBAC):
- `ADMIN`: Full access
- `RECRUITER`: Manage jobs, candidates, applications
- `INTERVIEWER`: View candidates, conduct interviews, add notes
- `MEMBER`: Read-only access

---

## Migration Strategy

### Initial Migration
```bash
npx prisma migrate dev --name init
```

### Production Migration
```bash
npx prisma migrate deploy
```

### Seed Data
Create seed script for:
- Demo organization
- Sample jobs
- Test candidates
- Assessment templates

### Backup Strategy
- Daily full backups
- Hourly incremental backups
- Point-in-time recovery (PITR) enabled
- Test restore procedure monthly

---

## Query Patterns & Examples

### Common Queries

#### Get Candidate Application Pipeline
```typescript
const applications = await prisma.application.findMany({
  where: {
    candidateId: candidateId,
    job: { organizationId: orgId }
  },
  include: {
    job: { select: { title: true, department: true } },
    interviews: { include: { interviewer: true } },
    assessmentSubmissions: true
  },
  orderBy: { createdAt: 'desc' }
})
```

#### Get Job Pipeline Statistics
```typescript
const stats = await prisma.application.groupBy({
  by: ['status'],
  where: { jobId: jobId },
  _count: true
})
```

#### Get Interview Schedule for Interviewer
```typescript
const interviews = await prisma.interview.findMany({
  where: {
    interviewerId: userId,
    scheduledAt: { gte: new Date() },
    status: 'SCHEDULED'
  },
  include: {
    application: {
      include: {
        candidate: true,
        job: true
      }
    }
  },
  orderBy: { scheduledAt: 'asc' }
})
```

#### Get Assessment Leaderboard
```typescript
const topScores = await prisma.assessmentSubmission.findMany({
  where: {
    assessmentId: assessmentId,
    status: 'EVALUATED'
  },
  orderBy: { totalScore: 'desc' },
  take: 10,
  include: {
    candidate: { select: { firstName: true, lastName: true } }
  }
})
```

---

## Future Enhancements

### Phase 2 Features
1. **Video Interview Storage**: Store recordings in blob storage, reference URLs in DB
2. **Resume Parsing**: Store parsed resume data in structured JSON
3. **Skills Database**: Normalize skills into separate table with relationships
4. **Email Templates**: Template management for automated emails
5. **Workflow Automation**: Trigger-based automation rules

### Advanced Analytics
1. **Time-to-Hire Metrics**: Track days in each stage
2. **Source Effectiveness**: Track conversion rates by source
3. **Interviewer Performance**: Rating consistency, time utilization
4. **Assessment Difficulty**: Question-level analytics

### Integration Expansion
1. **Background Check Services**: Checkr, Certn integration
2. **HRIS Integration**: Sync hired employees to BambooHR, Workday
3. **Job Board Posting**: Auto-post to LinkedIn, Indeed, Glassdoor
4. **Calendar Integration**: Google Calendar, Outlook sync

---

## Maintenance & Monitoring

### Health Checks
- Monitor connection pool usage
- Track slow queries (>100ms)
- Alert on failed migrations
- Monitor disk usage

### Performance Metrics
- Query execution time (p50, p95, p99)
- Database CPU and memory usage
- Connection count
- Cache hit rate

### Regular Maintenance
- **Weekly**: Review slow query log
- **Monthly**: Analyze table bloat, run VACUUM
- **Quarterly**: Review index usage, drop unused indexes
- **Yearly**: Schema review, archival strategy

---

## Support & Contact

For questions about this schema design:
- Review Prisma docs: https://www.prisma.io/docs
- Database best practices: PostgreSQL documentation
- Security guidelines: OWASP Top 10

---

**Schema Version**: 1.0.0
**Last Updated**: 2026-01-14
**Database**: PostgreSQL 15+
**ORM**: Prisma 5.x
