# Entity Relationship Diagram (ERD)

## Database Schema for Budget Planner

```mermaid
erDiagram
    USERS ||--o{ TRANSACTIONS : creates
    USERS ||--o{ SAVINGS_GOALS : sets
    USERS ||--o{ BUDGETS : defines
    USERS }o--o{ SHARED_GROUPS : "belongs to"
    SHARED_GROUPS ||--o{ TRANSACTIONS : contains
    
    USERS {
        ObjectId _id PK
        string name
        string email UK
        string password
        string currency
        enum role "user or admin"
        datetime createdAt
    }
    
    TRANSACTIONS {
        ObjectId _id PK
        ObjectId userId FK
        enum type "income or expense"
        number amount
        string category
        date date
        string description
        number autoCategoryConfidence
        ObjectId groupId FK "nullable"
        datetime createdAt
    }
    
    SAVINGS_GOALS {
        ObjectId _id PK
        ObjectId userId FK
        string title
        number targetAmount
        number currentAmount
        date deadline
        datetime createdAt
    }
    
    SHARED_GROUPS {
        ObjectId _id PK
        string groupName
        ObjectId[] members FK
        ObjectId createdBy FK
        ObjectId admin FK
        datetime createdAt
    }
    
    BUDGETS {
        ObjectId _id PK
        ObjectId userId FK
        string category
        number limit
        string month "YYYY-MM format"
        number spent
        datetime createdAt
    }
```

## Relationships Explained

### 1. Users ↔ Transactions (One-to-Many)
- One user can create multiple transactions
- Each transaction belongs to one user
- Foreign Key: `userId` in Transactions references `_id` in Users

### 2. Users ↔ Savings Goals (One-to-Many)
- One user can set multiple savings goals
- Each goal belongs to one user
- Foreign Key: `userId` in SavingsGoals references `_id` in Users

### 3. Users ↔ Budgets (One-to-Many)
- One user can define multiple budgets (per category, per month)
- Each budget belongs to one user
- Foreign Key: `userId` in Budgets references `_id` in Users

### 4. Users ↔ Shared Groups (Many-to-Many)
- One user can belong to multiple shared groups
- One group can have multiple members
- Junction: `members[]` array in SharedGroups contains user IDs

### 5. Shared Groups ↔ Transactions (One-to-Many)
- One group can contain multiple transactions
- Each group transaction is linked to the group
- Foreign Key: `groupId` in Transactions references `_id` in SharedGroups (nullable)

## Indexes for Performance

### Users Collection
- `email` - Unique index for fast login lookup

### Transactions Collection
- `userId` - Index for user's transaction queries
- `date` - Index for date-range queries
- `category` - Index for category filtering
- Compound index: `{userId: 1, date: -1}` for user's recent transactions

### Budgets Collection
- Compound index: `{userId: 1, month: 1, category: 1}` for budget lookups

### Savings Goals Collection
- `userId` - Index for user's goals
- `deadline` - Index for deadline sorting

### Shared Groups Collection
- `members` - Index for member lookup
- `admin` - Index for admin queries

## Data Integrity Rules

1. **Cascade Delete**: When a user is deleted, all their transactions, goals, and budgets are deleted
2. **Group Cleanup**: When a user leaves a group, remove from members array
3. **Transaction Validation**: Amount must be positive, category must exist
4. **Budget Validation**: Limit must be positive, month format must be YYYY-MM
5. **Goal Validation**: targetAmount > 0, deadline must be future date
