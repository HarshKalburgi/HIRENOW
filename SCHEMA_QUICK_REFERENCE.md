# HireNow Database Schema - Quick Reference

## 📊 Schema Overview

**Total Models**: 31
**Total Enums**: 12

## 🗂️ Model Categories

### 1. Core Entities (5 models)
| Model | Description | Key Relations |
|-------|-------------|---------------|
| **Organization** | Multi-tenant root | Users, Jobs, Candidates, Assessments, Employees |
| **User** | Platform users (HR, Recruiters, Interviewers) | Organization, Interviews, Evaluations, Notes |
| **Candidate** | Job applicants | Organization, Applications, Submissions |
| **Job** | Open positions | Organization, Applications |
| **Application** | Candidate → Job link | Candidate, Job, Interviews, Submissions |

### 2. Interview System (6 models)
| Model | Description | Purpose |
|-------|-------------|---------|
| **Interview** | Scheduled/completed interview | Main interview record |
| **InterviewEvaluation** | Category-specific ratings | Detailed scorecard |
| **AIInsight** | AI analysis of interview | AI-generated insights |
| **InterviewTranscript** | Speech-to-text record | Searchable transcript |
| **LiveSession** | Real-time session state | Active interview tracking |

### 3. Live Session Tracking (3 models)
| Model | Description | Tracks |
|-------|-------------|--------|
| **CodeSubmission** | Code submitted in arena | Code execution & quality |
| **ProctoringEvent** | Suspicious activities | Cheating detection |
| **SessionMetric** | Time-series metrics | Engagement, confidence scores |

### 4. Assessment System (8 models)
| Model | Description | Purpose |
|-------|-------------|---------|
| **Assessment** | Test/quiz template | Top-level assessment config |
| **AssessmentSection** | Question grouping | Organize questions |
| **Question** | Individual question | Polymorphic (MCQ/Coding/Text) |
| **MCQOption** | Multiple choice option | For MCQ questions |
| **TestCase** | Coding test case | For coding questions |
| **AssessmentSubmission** | Candidate attempt | Submission record |
| **CandidateAnswer** | Single answer | Per-question response |

### 5. Employee/Alumni (2 models)
| Model | Description | Purpose |
|-------|-------------|---------|
| **Employee** | Hired candidates | Alumni network |
| **Referral** | Employee referrals | Referral tracking |

### 6. Notes & Activity (2 models)
| Model | Description | Purpose |
|-------|-------------|---------|
| **Note** | Internal notes | Collaboration |
| **Activity** | Audit log | Full audit trail |

### 7. Settings & Config (2 models)
| Model | Description | Purpose |
|-------|-------------|---------|
| **NotificationPreference** | User notification settings | Per-user, per-type |
| **IntegrationConfig** | Third-party integrations | API configs |

---

## 🔗 Key Relationships

```
Organization (root)
├── User (HR team)
│   ├── Interview (as interviewer)
│   ├── InterviewEvaluation (as evaluator)
│   └── Note (author)
├── Candidate
│   ├── Application
│   │   ├── Interview
│   │   │   ├── InterviewEvaluation
│   │   │   ├── AIInsight
│   │   │   ├── InterviewTranscript
│   │   │   └── LiveSession
│   │   │       ├── CodeSubmission
│   │   │       ├── ProctoringEvent
│   │   │       └── SessionMetric
│   │   └── AssessmentSubmission
│   │       └── CandidateAnswer
│   ├── AssessmentSubmission
│   └── Note
├── Job
│   └── Application (see above)
├── Assessment
│   ├── AssessmentSection
│   │   └── Question
│   │       ├── MCQOption (if MCQ)
│   │       └── TestCase (if Coding)
│   └── AssessmentSubmission (see above)
└── Employee
    └── Referral
```

---

## 📋 All Enums

### UserRole
- ADMIN
- RECRUITER
- INTERVIEWER
- MEMBER

### JobStatus
- DRAFT
- ACTIVE
- PAUSED
- CLOSED
- ARCHIVED

### JobType
- FULL_TIME
- PART_TIME
- CONTRACT
- INTERNSHIP
- TEMPORARY

### JobLocationType
- REMOTE
- HYBRID
- ONSITE

### ApplicationStatus
- APPLIED
- SCREENING
- ASSESSMENT
- INTERVIEW
- OFFER
- HIRED
- REJECTED
- WITHDRAWN

### InterviewStatus
- SCHEDULED
- IN_PROGRESS
- COMPLETED
- CANCELLED
- NO_SHOW

### InterviewType
- PHONE_SCREEN
- TECHNICAL
- BEHAVIORAL
- SYSTEM_DESIGN
- CULTURAL_FIT
- FINAL
- HR_ROUND

### AssessmentStatus
- DRAFT
- PUBLISHED
- ARCHIVED

### QuestionType
- MCQ
- CODING
- TEXT

### CodingLanguage
- JAVASCRIPT
- TYPESCRIPT
- PYTHON
- JAVA
- CPP
- CSHARP
- GO
- RUST
- RUBY
- PHP

### SubmissionStatus
- NOT_STARTED
- IN_PROGRESS
- SUBMITTED
- EVALUATED
- EXPIRED

### ProctoringEventType
- FACE_NOT_DETECTED
- MULTIPLE_FACES
- TAB_SWITCH
- COPY_PASTE
- SUSPICIOUS_ACTIVITY
- EXTERNAL_ASSISTANCE

### ProctoringStatus
- CLEAR
- WARNING
- ALERT

### ActivityType
- APPLICATION_CREATED
- APPLICATION_STATUS_CHANGED
- INTERVIEW_SCHEDULED
- INTERVIEW_COMPLETED
- ASSESSMENT_ASSIGNED
- ASSESSMENT_SUBMITTED
- NOTE_ADDED
- EMAIL_SENT
- CANDIDATE_MOVED
- OFFER_SENT

### NotificationType
- APPLICATION
- INTERVIEW
- ASSESSMENT
- OFFER
- SYSTEM

### IntegrationType
- EMAIL
- CALENDAR
- VIDEO_MEETING
- ATS
- SLACK
- TEAMS

---

## 🎯 Feature to Model Mapping

### Dashboard Overview
- **Organization**: Company stats
- **Job**: Active jobs count
- **Application**: Pipeline counts by status
- **Interview**: Upcoming interviews
- **Activity**: Recent activity feed

### Jobs Page
- **Job**: Job listings
- **Application**: Application counts per job
- **Organization**: Organization filter

### Candidates Page
- **Candidate**: Candidate profiles
- **Application**: Application history
- **AssessmentSubmission**: Assessment scores
- **Note**: Internal notes

### Applications Pipeline
- **Application**: Pipeline management
- **Candidate**: Candidate info
- **Job**: Job details
- **Activity**: Status changes

### Interviews Page
- **Interview**: Interview list/detail
- **Application**: Linked application
- **User**: Interviewer info
- **InterviewEvaluation**: Ratings
- **AIInsight**: AI analysis

### Live Interview Page
- **LiveSession**: Session state
- **Interview**: Interview details
- **CodeSubmission**: Code arena
- **ProctoringEvent**: Monitoring alerts
- **SessionMetric**: Real-time metrics
- **InterviewTranscript**: Transcript

### Assessments Page
- **Assessment**: Assessment templates
- **AssessmentSection**: Sections
- **Question**: Questions
- **MCQOption** / **TestCase**: Question data
- **AssessmentSubmission**: Candidate results

### Assessment Taking (Candidate View)
- **Assessment**: Instructions & config
- **AssessmentSection**: Section navigation
- **Question**: Question display
- **AssessmentSubmission**: Save submission
- **CandidateAnswer**: Save answers
- **ProctoringEvent**: Track violations

### Analytics Page
- **Application**: Funnel metrics
- **Interview**: Time-to-hire
- **AssessmentSubmission**: Pass rates
- **Job**: Source effectiveness
- **Activity**: Activity trends

### Alumni Page
- **Employee**: Hired candidates
- **Referral**: Referral tracking
- **Application**: Original application link

### Settings Page
- **User**: Profile settings
- **Organization**: Org settings
- **NotificationPreference**: Notification config
- **IntegrationConfig**: Integration setup

---

## 🔐 Security Features

### Multi-Tenancy
- All major entities scoped to `organizationId`
- Row-level security at application layer

### Soft Deletes
- `deletedAt` on: Organization, User, Candidate, Job, Assessment

### Audit Trail
- `Activity` model tracks all actions
- Timestamps on all models (`createdAt`, `updatedAt`)

### Data Encryption
- Hash passwords (bcrypt)
- Encrypt integration configs
- Consider encrypting PII (resumes, recordings)

---

## ⚡ Performance Features

### Indexes
- Primary: All foreign keys auto-indexed
- Organization: `organizationId` on all org-scoped tables
- Status: `status` fields indexed
- Search: `email`, `title`, timestamps
- Soft delete: `deletedAt` indexed

### Denormalization
- `Job.applications` count
- `Employee.referralCount`
- Candidate scores (overall, technical, cultural)

### Query Optimization
- Use `select` for specific fields
- Eager load with `include` judiciously
- Pagination with cursor-based approach
- Cache frequently accessed data (Redis)

---

## 📦 Data Types

### JSON Fields (Flexible Data)
- **Organization.settings**: Org config
- **Candidate.skills**: Skill array
- **Job.requirements**: Requirement array
- **Job.benefits**: Benefit array
- **Job.skills**: Required skills
- **Question.tags**: Tag array
- **Assessment.tags**: Tag array
- **AIInsight.keyStrengths**: Strengths array
- **AIInsight.areasToExplore**: Areas array
- **InterviewTranscript.content**: Transcript segments
- **CandidateAnswer.selectedOptions**: Selected option IDs
- **ProctoringEvent.metadata**: Event context
- **Activity.metadata**: Activity context
- **IntegrationConfig.config**: API credentials (encrypt!)

### Text Fields (Long Content)
- `@db.Text` for: descriptions, notes, feedback, code, content

---

## 🚀 Migration Commands

### Development
```bash
# Create migration
npx prisma migrate dev --name your_migration_name

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Generate Prisma Client
npx prisma generate

# Open Prisma Studio (DB GUI)
npx prisma studio
```

### Production
```bash
# Deploy migrations
npx prisma migrate deploy

# Check migration status
npx prisma migrate status
```

### Seed Database
```bash
npx prisma db seed
```

---

## 📊 Estimated Table Sizes (1 year, mid-size company)

| Model | Estimated Rows | Notes |
|-------|---------------|-------|
| Organization | 1 | Single tenant |
| User | 50 | HR team |
| Candidate | 10,000 | Job applicants |
| Job | 100 | Active + closed jobs |
| Application | 25,000 | ~250 per job |
| Interview | 5,000 | ~20% of applications |
| Assessment | 20 | Reusable templates |
| Question | 500 | ~25 per assessment |
| AssessmentSubmission | 15,000 | ~60% take assessments |
| CandidateAnswer | 150,000 | ~10 questions per submission |
| LiveSession | 5,000 | One per interview |
| CodeSubmission | 25,000 | ~5 per live session |
| ProctoringEvent | 50,000 | Multiple per session |
| Activity | 100,000 | All actions logged |
| Note | 10,000 | Internal collaboration |

**Total Estimated**: ~400K rows per year

---

## 🎓 Next Steps

1. **Run Migration**:
   ```bash
   npx prisma migrate dev --name comprehensive_schema
   ```

2. **Generate Client**:
   ```bash
   npx prisma generate
   ```

3. **Create Seed Script**: `prisma/seed.ts`
   - Organization
   - Admin user
   - Sample jobs
   - Sample candidates
   - Assessment templates

4. **Update .env**:
   ```
   DATABASE_URL="postgresql://user:password@localhost:5432/hirenow?schema=public"
   ```

5. **Test Queries**: Create test file to verify relationships

6. **Set Up Backups**: Configure automated backups

7. **Monitor Performance**: Set up query logging

---

## 📚 Resources

- **Full Documentation**: See [DATABASE_DESIGN.md](./DATABASE_DESIGN.md)
- **Prisma Docs**: https://www.prisma.io/docs
- **Schema File**: [prisma/schema.prisma](./prisma/schema.prisma)

---

**Version**: 1.0.0
**Models**: 31
**Enums**: 12
**Last Updated**: 2026-01-14
