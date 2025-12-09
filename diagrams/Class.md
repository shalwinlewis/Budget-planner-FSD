# Class Diagram

## Budget Planner System - Object-Oriented Design

```mermaid
classDiagram
    class User {
        -ObjectId _id
        -String name
        -String email
        -String password
        -String currency
        -String role
        -Date createdAt
        +signup(name, email, password, currency) User
        +login(email, password) String
        +comparePassword(password) Boolean
        +generateToken() String
        +updateProfile(updates) User
        +changeCurrency(currency) User
    }
    
    class Transaction {
        -ObjectId _id
        -ObjectId userId
        -String type
        -Number amount
        -String category
        -Date date
        -String description
        -Number autoCategoryConfidence
        -ObjectId groupId
        -Date createdAt
        +create(data) Transaction
        +findByUser(userId, filters) Transaction[]
        +findByGroup(groupId) Transaction[]
        +update(id, data) Transaction
        +delete(id) Boolean
        +getTotalByCategory(userId, month) Object
        +getMonthlyTrend(userId, months) Object[]
    }
    
    class SavingsGoal {
        -ObjectId _id
        -ObjectId userId
        -String title
        -Number targetAmount
        -Number currentAmount
        -Date deadline
        -Date createdAt
        +create(data) SavingsGoal
        +findByUser(userId) SavingsGoal[]
        +updateProgress(id, amount) SavingsGoal
        +delete(id) Boolean
        +getProgressPercentage() Number
        +getDaysRemaining() Number
        +isCompleted() Boolean
    }
    
    class Budget {
        -ObjectId _id
        -ObjectId userId
        -String category
        -Number limit
        -String month
        -Number spent
        -Date createdAt
        +create(data) Budget
        +findByUser(userId, month) Budget[]
        +update(id, data) Budget
        +delete(id) Boolean
        +updateSpent(userId, category, month) Budget
        +checkLimit(userId, category, month) Object
        +getWarnings(userId) Object[]
        +isOverBudget() Boolean
        +getRemainingAmount() Number
    }
    
    class SharedGroup {
        -ObjectId _id
        -String groupName
        -ObjectId[] members
        -ObjectId createdBy
        -ObjectId admin
        -Date createdAt
        +create(name, creatorId) SharedGroup
        +addMember(groupId, userId) SharedGroup
        +removeMember(groupId, userId) SharedGroup
        +findByUser(userId) SharedGroup[]
        +getGroupAnalytics(groupId) Object
        +isMember(groupId, userId) Boolean
        +isAdmin(groupId, userId) Boolean
        +delete(id) Boolean
    }
    
    class AIEngine {
        <<service>>
        +categorizeTransaction(description, userId) Object
        +getMonthlySummary(userId, month) Object
        +getSavingsSuggestions(userId) Object[]
        +getSpendingAlerts(userId) Object[]
        -analyzeKeywords(description) String
        -analyzeHistory(userId, description) String
        -calculateConfidence(matches) Number
        -detectAnomalies(userId, transactions) Object[]
        -calculateSavingsRate(income, expenses) Number
    }
    
    class AuthController {
        <<controller>>
        +signup(req, res) Response
        +login(req, res) Response
        +getProfile(req, res) Response
        +updateProfile(req, res) Response
        -validateSignup(data) Boolean
        -validateLogin(data) Boolean
    }
    
    class TransactionController {
        <<controller>>
        +addTransaction(req, res) Response
        +getTransactions(req, res) Response
        +updateTransaction(req, res) Response
        +deleteTransaction(req, res) Response
        +getAnalytics(req, res) Response
        -validateTransaction(data) Boolean
    }
    
    class BudgetController {
        <<controller>>
        +createBudget(req, res) Response
        +getBudgets(req, res) Response
        +updateBudget(req, res) Response
        +checkBudget(req, res) Response
        +getWarnings(req, res) Response
        -validateBudget(data) Boolean
    }
    
    class SavingsController {
        <<controller>>
        +createGoal(req, res) Response
        +getGoals(req, res) Response
        +updateGoal(req, res) Response
        +deleteGoal(req, res) Response
        -validateGoal(data) Boolean
    }
    
    class GroupController {
        <<controller>>
        +createGroup(req, res) Response
        +joinGroup(req, res) Response
        +getGroup(req, res) Response
        +addGroupTransaction(req, res) Response
        +leaveGroup(req, res) Response
        -validateGroup(data) Boolean
    }
    
    class AIController {
        <<controller>>
        +getSummary(req, res) Response
        +getSuggestions(req, res) Response
        +categorize(req, res) Response
        +getAlerts(req, res) Response
    }
    
    class AdminController {
        <<controller>>
        +getAllUsers(req, res) Response
        +getAllTransactions(req, res) Response
        +blockUser(req, res) Response
        +deleteUser(req, res) Response
        +getAnalytics(req, res) Response
        +manageCategories(req, res) Response
        -checkAdminRole(userId) Boolean
    }
    
    class AuthMiddleware {
        <<middleware>>
        +verifyToken(req, res, next) void
        +checkAdmin(req, res, next) void
        -extractToken(req) String
        -validateToken(token) Object
    }
    
    User "1" --> "0..*" Transaction : creates
    User "1" --> "0..*" SavingsGoal : sets
    User "1" --> "0..*" Budget : defines
    User "0..*" --> "0..*" SharedGroup : belongs to
    SharedGroup "1" --> "0..*" Transaction : contains
    
    TransactionController ..> Transaction : uses
    TransactionController ..> AIEngine : uses
    TransactionController ..> Budget : updates
    
    BudgetController ..> Budget : uses
    SavingsController ..> SavingsGoal : uses
    GroupController ..> SharedGroup : uses
    GroupController ..> Transaction : uses
    
    AIController ..> AIEngine : uses
    AIController ..> Transaction : analyzes
    
    AuthController ..> User : manages
    AdminController ..> User : manages
    AdminController ..> Transaction : oversees
    
    AuthMiddleware ..> User : validates
    
    TransactionController --|> AuthMiddleware : protected by
    BudgetController --|> AuthMiddleware : protected by
    SavingsController --|> AuthMiddleware : protected by
    GroupController --|> AuthMiddleware : protected by
    AIController --|> AuthMiddleware : protected by
    AdminController --|> AuthMiddleware : protected by
```

## Class Descriptions

### Model Classes (Database Entities)

#### User
**Purpose**: Represents a user account in the system

**Attributes**:
- `_id`: Unique identifier (MongoDB ObjectId)
- `name`: User's full name
- `email`: Unique email address
- `password`: Hashed password (bcrypt)
- `currency`: Preferred currency (INR/USD/EUR/etc.)
- `role`: User role (user/admin)
- `createdAt`: Account creation timestamp

**Methods**:
- `signup()`: Create new user account
- `login()`: Authenticate and return JWT token
- `comparePassword()`: Verify password against hash
- `generateToken()`: Create JWT token
- `updateProfile()`: Update user information
- `changeCurrency()`: Change preferred currency

---

#### Transaction
**Purpose**: Represents income or expense entry

**Attributes**:
- `_id`: Unique identifier
- `userId`: Reference to User
- `type`: "income" or "expense"
- `amount`: Transaction amount
- `category`: Category (FOOD, TRANSPORT, etc.)
- `date`: Transaction date
- `description`: User description
- `autoCategoryConfidence`: AI confidence score (0-100)
- `groupId`: Reference to SharedGroup (optional)
- `createdAt`: Creation timestamp

**Methods**:
- `create()`: Add new transaction
- `findByUser()`: Get user's transactions with filters
- `findByGroup()`: Get group transactions
- `update()`: Modify transaction
- `delete()`: Remove transaction
- `getTotalByCategory()`: Aggregate by category
- `getMonthlyTrend()`: Calculate monthly trends

---

#### SavingsGoal
**Purpose**: Represents a savings target

**Attributes**:
- `_id`: Unique identifier
- `userId`: Reference to User
- `title`: Goal name
- `targetAmount`: Target amount to save
- `currentAmount`: Current saved amount
- `deadline`: Target completion date
- `createdAt`: Creation timestamp

**Methods**:
- `create()`: Create new goal
- `findByUser()`: Get user's goals
- `updateProgress()`: Add contribution
- `delete()`: Remove goal
- `getProgressPercentage()`: Calculate completion %
- `getDaysRemaining()`: Days until deadline
- `isCompleted()`: Check if goal reached

---

#### Budget
**Purpose**: Represents spending limit for a category

**Attributes**:
- `_id`: Unique identifier
- `userId`: Reference to User
- `category`: Category name
- `limit`: Maximum spending amount
- `month`: Month (YYYY-MM format)
- `spent`: Current spent amount
- `createdAt`: Creation timestamp

**Methods**:
- `create()`: Create budget limit
- `findByUser()`: Get user's budgets
- `update()`: Modify budget
- `delete()`: Remove budget
- `updateSpent()`: Recalculate spent amount
- `checkLimit()`: Check if over budget
- `getWarnings()`: Get budget warnings
- `isOverBudget()`: Boolean check
- `getRemainingAmount()`: Calculate remaining

---

#### SharedGroup
**Purpose**: Represents a shared budget group

**Attributes**:
- `_id`: Unique identifier
- `groupName`: Group name
- `members`: Array of User IDs
- `createdBy`: Creator User ID
- `admin`: Admin User ID
- `createdAt`: Creation timestamp

**Methods**:
- `create()`: Create new group
- `addMember()`: Add user to group
- `removeMember()`: Remove user from group
- `findByUser()`: Get user's groups
- `getGroupAnalytics()`: Calculate group statistics
- `isMember()`: Check membership
- `isAdmin()`: Check admin status
- `delete()`: Remove group

---

### Service Classes

#### AIEngine
**Purpose**: Intelligent recommendation and categorization service

**Public Methods**:
- `categorizeTransaction()`: Suggest category for transaction
- `getMonthlySummary()`: Generate monthly financial report
- `getSavingsSuggestions()`: Provide saving recommendations
- `getSpendingAlerts()`: Detect unusual spending

**Private Methods**:
- `analyzeKeywords()`: Keyword-based categorization
- `analyzeHistory()`: Pattern-based categorization
- `calculateConfidence()`: Compute confidence score
- `detectAnomalies()`: Find unusual transactions
- `calculateSavingsRate()`: Calculate savings percentage

---

### Controller Classes

#### AuthController
**Purpose**: Handle authentication requests

**Methods**:
- `signup()`: Process user registration
- `login()`: Process user login
- `getProfile()`: Get current user profile
- `updateProfile()`: Update user information
- `validateSignup()`: Validate registration data
- `validateLogin()`: Validate login credentials

#### TransactionController
**Purpose**: Handle transaction operations

**Methods**:
- `addTransaction()`: Create new transaction
- `getTransactions()`: Retrieve transactions
- `updateTransaction()`: Modify transaction
- `deleteTransaction()`: Remove transaction
- `getAnalytics()`: Get transaction analytics
- `validateTransaction()`: Validate transaction data

#### BudgetController
**Purpose**: Handle budget operations

**Methods**:
- `createBudget()`: Create budget limit
- `getBudgets()`: Retrieve budgets
- `updateBudget()`: Modify budget
- `checkBudget()`: Check budget status
- `getWarnings()`: Get budget warnings
- `validateBudget()`: Validate budget data

#### SavingsController
**Purpose**: Handle savings goal operations

**Methods**:
- `createGoal()`: Create savings goal
- `getGoals()`: Retrieve goals
- `updateGoal()`: Update goal progress
- `deleteGoal()`: Remove goal
- `validateGoal()`: Validate goal data

#### GroupController
**Purpose**: Handle shared group operations

**Methods**:
- `createGroup()`: Create shared group
- `joinGroup()`: Join existing group
- `getGroup()`: Get group details
- `addGroupTransaction()`: Add transaction to group
- `leaveGroup()`: Leave group
- `validateGroup()`: Validate group data

#### AIController
**Purpose**: Handle AI recommendation requests

**Methods**:
- `getSummary()`: Get monthly summary
- `getSuggestions()`: Get saving suggestions
- `categorize()`: Get category suggestion
- `getAlerts()`: Get spending alerts

#### AdminController
**Purpose**: Handle admin operations

**Methods**:
- `getAllUsers()`: Get all users (paginated)
- `getAllTransactions()`: Get all transactions
- `blockUser()`: Block/unblock user
- `deleteUser()`: Delete user account
- `getAnalytics()`: Get system analytics
- `manageCategories()`: CRUD for categories
- `checkAdminRole()`: Verify admin privileges

---

### Middleware Classes

#### AuthMiddleware
**Purpose**: Protect routes with JWT authentication

**Methods**:
- `verifyToken()`: Verify JWT token
- `checkAdmin()`: Verify admin role
- `extractToken()`: Extract token from header
- `validateToken()`: Validate token signature

---

## Relationships

### Associations
- **User → Transaction** (1:N): One user creates many transactions
- **User → SavingsGoal** (1:N): One user sets many goals
- **User → Budget** (1:N): One user defines many budgets
- **User ↔ SharedGroup** (N:M): Users belong to multiple groups
- **SharedGroup → Transaction** (1:N): Group contains many transactions

### Dependencies
- Controllers depend on Models for data operations
- Controllers depend on Services (AIEngine) for business logic
- All controllers protected by AuthMiddleware
- TransactionController uses AIEngine for categorization
- TransactionController updates Budget when adding expenses

### Inheritance
- All controllers inherit authentication protection from AuthMiddleware

## Design Patterns Used

1. **MVC Pattern**: Separation of Models, Controllers, and Views (React)
2. **Service Layer**: AIEngine provides business logic
3. **Middleware Pattern**: AuthMiddleware for cross-cutting concerns
4. **Repository Pattern**: Models encapsulate database operations
5. **Singleton**: Database connection (not shown in diagram)
