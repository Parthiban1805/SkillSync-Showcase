# Database Schema (ERD)

Although MongoDB is NoSQL, SkillSync enforces a structured schema using Mongoose to ensure data integrity.

```mermaid
erDiagram
    User ||--o{ Student : "linked to"
    Student ||--o{ PracticeProgress : "tracks"
    Student ||--o{ Course : "enrolled in"
    
    %% User Collection
    User {
        ObjectId _id
        String email
        String password_hash
        String role "admin|student"
        Boolean isVerified
        Date createdAt
    }

    %% Student Profile (Sanitized)
    Student {
        ObjectId _id
        ObjectId user_id FK
        String roll_no
        String department
        String current_year
        Array skills
    }

    %% Content Management
    Course {
        ObjectId _id
        String title
        String code
        String difficulty
        Array tags
    }

    %% Gamification / Progress
    PracticeProgress {
        ObjectId _id
        ObjectId student_id FK
        ObjectId problem_id FK
        String status "solved|attempted"
        Number attempts
        String code_snapshot
        Date last_attempted
    }

    %% Relationships
    User ||--o{ Course : "instructor manages"
```

## Schema Design Principles

1.  **Reference Pattern**: We use references (Foreign Keys conceptually) (`user_id`, `student_id`) rather than embedding for entities that grow indefinitely (like `PracticeProgress`).
2.  **Indexing**: Fields like `email` and `roll_no` are uniqueness-indexed for fast lookup.
3.  **Security**: `password_hash` is never returned in queries (selected out by default).
