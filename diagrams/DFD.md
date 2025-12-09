# Data Flow Diagram (DFD)

## Budget Planner System - Data Flow Analysis

---

## Level 0: Context Diagram

```mermaid
graph LR
    User((User))
    Admin((Admin))
    
    System[Budget Planner<br/>System]
    
    DB[(MongoDB<br/>Database)]
    
    User -->|Login credentials, transactions,<br/>goals, budgets| System
    System -->|Dashboard data, reports,<br/>AI suggestions| User
    
    Admin -->|User management,<br/>system queries| System
    System -->|Analytics, reports,<br/>user data| Admin
    
    System <-->|Store/Retrieve<br/>all data| DB
```

### External Entities
- **User**: Regular users managing personal finances
- **Admin**: System administrators
- **Database**: MongoDB data store

### Data Flows (Level 0)
1. **User → System**: Login credentials, transaction data, savings goals, budget limits, group operations
2. **System → User**: Dashboard analytics, AI recommendations, budget warnings, reports
3. **Admin → System**: User management commands, analytics queries
4. **System → Admin**: System analytics, user data, platform reports
5. **System ↔ Database**: All data persistence operations

---

## Level 1: Main Processes

```mermaid
graph TB
    User((User))
    Admin((Admin))
    
    subgraph "Budget Planner System"
        P1[1.0<br/>Authentication<br/>& Authorization]
        P2[2.0<br/>Transaction<br/>Management]
        P3[3.0<br/>Budget<br/>Management]
        P4[4.0<br/>Savings Goal<br/>Management]
        P5[5.0<br/>Shared Group<br/>Management]
        P6[6.0<br/>AI Recommendation<br/>Engine]
        P7[7.0<br/>Dashboard<br/>& Analytics]
        P8[8.0<br/>Admin<br/>Management]
    end
    
    D1[(D1: Users)]
    D2[(D2: Transactions)]
    D3[(D3: Budgets)]
    D4[(D4: Savings Goals)]
    D5[(D5: Shared Groups)]
    
    User -->|Login/Signup data| P1
    P1 -->|JWT token| User
    P1 -->|User data| D1
    
    User -->|Transaction data| P2
    P2 -->|Transaction confirmation| User
    P2 -->|Store transaction| D2
    P2 -->|Request categorization| P6
    P6 -->|Suggested category| P2
    P2 -->|Update spent amount| P3
    
    User -->|Budget limits| P3
    P3 -->|Budget status| User
    P3 -->|Store budget| D3
    P3 -->|Read transactions| D2
    P3 -->|Budget warnings| User
    
    User -->|Goal data| P4
    P4 -->|Goal progress| User
    P4 -->|Store goal| D4
    
    User -->|Group operations| P5
    P5 -->|Group data| User
    P5 -->|Store group| D5
    P5 -->|Group transactions| D2
    
    User -->|Request insights| P6
    P6 -->|AI suggestions| User
    P6 -->|Read transactions| D2
    P6 -->|Read budgets| D3
    
    User -->|Request dashboard| P7
    P7 -->|Charts & analytics| User
    P7 -->|Read all data| D2
    P7 -->|Read budgets| D3
    P7 -->|Read goals| D4
    
    Admin -->|Admin commands| P8
    P8 -->|System reports| Admin
    P8 -->|Manage users| D1
    P8 -->|View transactions| D2
```

### Processes (Level 1)

#### 1.0 Authentication & Authorization
**Input**: Login credentials, signup data
**Output**: JWT token, user profile
**Data Stores**: D1 (Users)
**Description**: Handles user registration, login, and token generation

#### 2.0 Transaction Management
**Input**: Transaction data (income/expense)
**Output**: Transaction confirmation, AI category suggestion
**Data Stores**: D2 (Transactions)
**Description**: Creates, reads, updates, deletes transactions with AI categorization

#### 3.0 Budget Management
**Input**: Budget limits, category, month
**Output**: Budget status, warnings
**Data Stores**: D3 (Budgets), D2 (Transactions)
**Description**: Manages spending limits and monitors budget compliance

#### 4.0 Savings Goal Management
**Input**: Goal data (target, deadline)
**Output**: Goal progress, completion status
**Data Stores**: D4 (Savings Goals)
**Description**: Tracks savings goals and progress

#### 5.0 Shared Group Management
**Input**: Group operations (create, join, add transaction)
**Output**: Group data, member list
**Data Stores**: D5 (Shared Groups), D2 (Transactions)
**Description**: Manages shared budget groups and group transactions

#### 6.0 AI Recommendation Engine
**Input**: User ID, transaction history
**Output**: Category suggestions, monthly summary, savings tips, alerts
**Data Stores**: D2 (Transactions), D3 (Budgets)
**Description**: Analyzes spending patterns and provides intelligent recommendations

#### 7.0 Dashboard & Analytics
**Input**: User ID, date range
**Output**: Charts, statistics, visual analytics
**Data Stores**: D2, D3, D4 (All data)
**Description**: Aggregates data and generates visual reports

#### 8.0 Admin Management
**Input**: Admin commands, queries
**Output**: System analytics, user reports
**Data Stores**: D1 (Users), D2 (Transactions)
**Description**: Provides administrative oversight and system management

---

## Level 2: Transaction Management (Process 2.0)

```mermaid
graph TB
    User((User))
    
    subgraph "2.0 Transaction Management"
        P21[2.1<br/>Validate<br/>Transaction]
        P22[2.2<br/>AI Auto-<br/>Categorize]
        P23[2.3<br/>Save<br/>Transaction]
        P24[2.4<br/>Update<br/>Budget]
        P25[2.5<br/>Check Budget<br/>Warnings]
        P26[2.6<br/>Retrieve<br/>Transactions]
    end
    
    D2[(D2: Transactions)]
    D3[(D3: Budgets)]
    AI[6.0 AI Engine]
    
    User -->|Transaction input| P21
    P21 -->|Valid data| P22
    P21 -->|Validation errors| User
    
    P22 -->|Request category| AI
    AI -->|Suggested category| P22
    P22 -->|Categorized data| P23
    
    P23 -->|Store| D2
    P23 -->|Transaction saved| P24
    
    P24 -->|Read budget| D3
    P24 -->|Update spent| D3
    P24 -->|Updated budget| P25
    
    P25 -->|Check limits| D3
    P25 -->|Warning (if any)| User
    P25 -->|Success message| User
    
    User -->|Filter criteria| P26
    P26 -->|Query| D2
    P26 -->|Transaction list| User
```

### Sub-Processes (Level 2 - Transaction Management)

#### 2.1 Validate Transaction
**Input**: Raw transaction data
**Output**: Validated data or error messages
**Description**: Validates amount, date, description, type

#### 2.2 AI Auto-Categorize
**Input**: Transaction description
**Output**: Suggested category with confidence score
**Description**: Uses AI engine to suggest appropriate category

#### 2.3 Save Transaction
**Input**: Validated, categorized transaction
**Output**: Saved transaction with ID
**Description**: Persists transaction to database

#### 2.4 Update Budget
**Input**: Transaction data (category, amount, month)
**Output**: Updated budget spent amount
**Description**: Updates corresponding budget's spent field

#### 2.5 Check Budget Warnings
**Input**: Updated budget data
**Output**: Warning message if over/near limit
**Description**: Checks if budget limit exceeded or approaching

#### 2.6 Retrieve Transactions
**Input**: User ID, filters (date, category, type)
**Output**: Filtered transaction list
**Description**: Queries and returns user's transactions

---

## Level 2: AI Recommendation Engine (Process 6.0)

```mermaid
graph TB
    User((User))
    Controller[Transaction<br/>Controller]
    
    subgraph "6.0 AI Recommendation Engine"
        P61[6.1<br/>Keyword<br/>Analysis]
        P62[6.2<br/>Historical<br/>Pattern Analysis]
        P63[6.3<br/>Calculate<br/>Confidence]
        P64[6.4<br/>Generate Monthly<br/>Summary]
        P65[6.5<br/>Detect<br/>Anomalies]
        P66[6.6<br/>Generate<br/>Suggestions]
    end
    
    D2[(D2: Transactions)]
    D3[(D3: Budgets)]
    
    Controller -->|Description| P61
    P61 -->|Keywords found| P63
    
    Controller -->|User ID, description| P62
    P62 -->|Query history| D2
    D2 -->|Past transactions| P62
    P62 -->|Pattern match| P63
    
    P63 -->|Category + confidence| Controller
    
    User -->|Request summary| P64
    P64 -->|Query transactions| D2
    P64 -->|Query budgets| D3
    D2 -->|Transaction data| P64
    D3 -->|Budget data| P64
    P64 -->|Monthly report| User
    
    User -->|Request alerts| P65
    P65 -->|Query transactions| D2
    D2 -->|Recent transactions| P65
    P65 -->|Anomaly alerts| User
    
    User -->|Request suggestions| P66
    P66 -->|Query data| D2
    P66 -->|Query budgets| D3
    D2 -->|Spending data| P66
    D3 -->|Budget data| P66
    P66 -->|Saving tips| User
```

### Sub-Processes (Level 2 - AI Engine)

#### 6.1 Keyword Analysis
**Input**: Transaction description
**Output**: Matched keywords and potential category
**Description**: Scans description for category keywords

#### 6.2 Historical Pattern Analysis
**Input**: User ID, transaction description
**Output**: Pattern-based category suggestion
**Description**: Analyzes user's past similar transactions

#### 6.3 Calculate Confidence
**Input**: Keyword matches, pattern matches
**Output**: Category with confidence score (0-100%)
**Description**: Combines analysis results to determine confidence

#### 6.4 Generate Monthly Summary
**Input**: User ID, month
**Output**: Income/expense summary, category breakdown
**Description**: Aggregates monthly financial data

#### 6.5 Detect Anomalies
**Input**: User ID, recent transactions
**Output**: Unusual spending alerts
**Description**: Identifies transactions that deviate from patterns

#### 6.6 Generate Suggestions
**Input**: User ID, spending data, budget data
**Output**: Personalized saving recommendations
**Description**: Analyzes spending and suggests improvements

---

## Data Stores

### D1: Users
**Contents**: User accounts (name, email, password, currency, role)
**Accessed By**: P1 (Auth), P8 (Admin)

### D2: Transactions
**Contents**: All income and expense records
**Accessed By**: P2 (Transaction Mgmt), P3 (Budget), P5 (Groups), P6 (AI), P7 (Dashboard), P8 (Admin)

### D3: Budgets
**Contents**: Budget limits and spent amounts
**Accessed By**: P3 (Budget Mgmt), P6 (AI), P7 (Dashboard)

### D4: Savings Goals
**Contents**: Savings targets and progress
**Accessed By**: P4 (Goal Mgmt), P7 (Dashboard)

### D5: Shared Groups
**Contents**: Group information and members
**Accessed By**: P5 (Group Mgmt)

---

## Key Data Flows

1. **Transaction Creation Flow**: User → Validate → AI Categorize → Save → Update Budget → Check Warnings → User
2. **AI Categorization Flow**: Description → Keyword Analysis + Historical Analysis → Calculate Confidence → Category
3. **Dashboard Flow**: User Request → Query All Data Stores → Aggregate → Generate Charts → User
4. **Budget Warning Flow**: Transaction Saved → Update Budget Spent → Check Limit → Warning (if applicable) → User
5. **Monthly Summary Flow**: User Request → Query Transactions + Budgets → Analyze Patterns → Generate Report → User

---

## Data Flow Summary

The Budget Planner system processes data through 8 main processes:
1. Authentication validates users and issues tokens
2. Transaction Management handles income/expense with AI categorization
3. Budget Management tracks spending limits
4. Savings Goal Management monitors savings progress
5. Shared Group Management enables collaborative budgeting
6. AI Engine provides intelligent recommendations
7. Dashboard aggregates data for visualization
8. Admin Management provides system oversight

All data flows through MongoDB data stores, with the AI Engine analyzing transaction patterns to provide personalized financial insights.
