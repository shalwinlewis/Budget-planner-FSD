# Use Case Diagram

## Budget Planner System - User Interactions

```mermaid
graph TB
    User((User))
    Admin((Admin))
    
    subgraph "Authentication"
        UC1[Sign Up]
        UC2[Login]
        UC3[Update Profile]
    end
    
    subgraph "Transaction Management"
        UC4[Add Income]
        UC5[Add Expense]
        UC6[View Transactions]
        UC7[Delete Transaction]
        UC8[Filter Transactions]
    end
    
    subgraph "Savings & Goals"
        UC9[Create Savings Goal]
        UC10[Update Goal Progress]
        UC11[View Goals]
        UC12[Delete Goal]
    end
    
    subgraph "Budget Management"
        UC13[Set Budget Limit]
        UC14[View Budget Status]
        UC15[Update Budget]
        UC16[Get Budget Warnings]
    end
    
    subgraph "Shared Budgets"
        UC17[Create Group]
        UC18[Join Group]
        UC19[Add Group Transaction]
        UC20[View Group Analytics]
        UC21[Leave Group]
    end
    
    subgraph "AI Features"
        UC22[Get AI Category Suggestion]
        UC23[View Monthly Summary]
        UC24[Get Savings Suggestions]
        UC25[View Spending Alerts]
    end
    
    subgraph "Dashboard & Analytics"
        UC26[View Dashboard]
        UC27[View Charts]
        UC28[Select Currency]
    end
    
    subgraph "Admin Functions"
        UC29[Manage All Users]
        UC30[View All Transactions]
        UC31[Block/Unblock User]
        UC32[Delete User]
        UC33[View System Analytics]
        UC34[Manage Categories]
        UC35[Generate Reports]
    end
    
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC8
    User --> UC9
    User --> UC10
    User --> UC11
    User --> UC12
    User --> UC13
    User --> UC14
    User --> UC15
    User --> UC16
    User --> UC17
    User --> UC18
    User --> UC19
    User --> UC20
    User --> UC21
    User --> UC22
    User --> UC23
    User --> UC24
    User --> UC25
    User --> UC26
    User --> UC27
    User --> UC28
    
    Admin --> UC29
    Admin --> UC30
    Admin --> UC31
    Admin --> UC32
    Admin --> UC33
    Admin --> UC34
    Admin --> UC35
    
    UC5 -.includes.-> UC22
    UC26 -.includes.-> UC27
    UC14 -.includes.-> UC16
```

## Use Case Descriptions

### Normal User Use Cases

#### Authentication
- **UC1: Sign Up** - Register with email, password, and currency selection
- **UC2: Login** - Authenticate and receive JWT token
- **UC3: Update Profile** - Change name, currency, or password

#### Transaction Management
- **UC4: Add Income** - Record income with category, amount, date, description
- **UC5: Add Expense** - Record expense with AI-powered category suggestion
- **UC6: View Transactions** - List all income/expenses with pagination
- **UC7: Delete Transaction** - Remove a transaction
- **UC8: Filter Transactions** - Filter by date range, category, type

#### Savings & Goals
- **UC9: Create Savings Goal** - Set target amount and deadline
- **UC10: Update Goal Progress** - Add contributions to goal
- **UC11: View Goals** - See all goals with progress bars
- **UC12: Delete Goal** - Remove completed or cancelled goal

#### Budget Management
- **UC13: Set Budget Limit** - Define spending limit per category/month
- **UC14: View Budget Status** - See current spending vs limit
- **UC15: Update Budget** - Modify budget limits
- **UC16: Get Budget Warnings** - Receive alerts when approaching/exceeding limit

#### Shared Budgets
- **UC17: Create Group** - Start a shared budget group (family/team)
- **UC18: Join Group** - Join existing group with invite code
- **UC19: Add Group Transaction** - Record shared expense/income
- **UC20: View Group Analytics** - See group's financial overview
- **UC21: Leave Group** - Exit from shared budget group

#### AI Features
- **UC22: Get AI Category Suggestion** - Receive smart category recommendation
- **UC23: View Monthly Summary** - See AI-generated financial report
- **UC24: Get Savings Suggestions** - Receive personalized saving tips
- **UC25: View Spending Alerts** - See unusual spending notifications

#### Dashboard & Analytics
- **UC26: View Dashboard** - See financial overview with key metrics
- **UC27: View Charts** - Visualize data with pie, bar, line charts
- **UC28: Select Currency** - Choose preferred currency (INR/USD/EUR/etc.)

### Admin Use Cases

#### Admin Functions
- **UC29: Manage All Users** - View, search, paginate all users
- **UC30: View All Transactions** - Oversight of all platform transactions
- **UC31: Block/Unblock User** - Suspend or restore user access
- **UC32: Delete User** - Remove user and their data
- **UC33: View System Analytics** - Platform usage statistics and trends
- **UC34: Manage Categories** - Add, edit, delete transaction categories
- **UC35: Generate Reports** - Create platform usage and financial reports

## Use Case Relationships

### Includes
- **Add Expense includes Get AI Category Suggestion**: When adding expense, AI automatically suggests category
- **View Dashboard includes View Charts**: Dashboard displays multiple charts
- **View Budget Status includes Get Budget Warnings**: Budget view shows warnings

### Extends
- AI features extend basic transaction management
- Admin functions extend user management capabilities

## Actors

### Primary Actors
1. **User** - Regular user managing personal finances
2. **Admin** - System administrator with elevated privileges

### Secondary Actors
- **AI Engine** - Automated system providing recommendations
- **Database** - Data persistence layer
- **Email Service** - (Future) For notifications and alerts
