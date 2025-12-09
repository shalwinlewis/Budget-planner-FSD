# Sequence Diagram

## Add Expense with AI Auto-Categorization Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Frontend UI
    participant API as Express API
    participant Auth as Auth Middleware
    participant Controller as Transaction Controller
    participant AI as AI Engine
    participant Budget as Budget Service
    participant DB as MongoDB
    
    User->>UI: Enter expense details<br/>(amount, description, date)
    UI->>UI: Validate form data
    
    UI->>API: POST /api/transactions/add<br/>{amount, description, date, type: "expense"}
    Note over UI,API: JWT token in Authorization header
    
    API->>Auth: Verify JWT token
    Auth->>Auth: Decode token & extract userId
    alt Invalid token
        Auth-->>API: 401 Unauthorized
        API-->>UI: Error: Invalid token
        UI-->>User: Show error message
    else Valid token
        Auth->>Controller: Pass request with userId
        
        Controller->>AI: categorizeTransaction(description)
        Note over AI: Analyze description using:<br/>1. Keyword matching<br/>2. Historical patterns<br/>3. User's past categorizations
        
        AI->>DB: Find user's past transactions
        DB-->>AI: Return transaction history
        
        AI->>AI: Calculate category & confidence
        AI-->>Controller: {category: "FOOD", confidence: 85}
        
        Controller->>Controller: Create transaction object<br/>{userId, amount, category,<br/>description, date, type,<br/>autoCategoryConfidence}
        
        Controller->>DB: Save transaction
        DB-->>Controller: Transaction saved (with _id)
        
        Controller->>Budget: checkBudgetStatus(userId, category, month)
        Budget->>DB: Find budget for category & month
        DB-->>Budget: Budget data
        
        Budget->>Budget: Calculate spent amount<br/>for this month
        Budget->>DB: Update budget.spent
        DB-->>Budget: Budget updated
        
        Budget->>Budget: Check if over limit
        alt Budget exceeded
            Budget-->>Controller: {warning: true, message: "80% of budget used"}
        else Budget OK
            Budget-->>Controller: {warning: false}
        end
        
        Controller-->>API: {success: true, transaction, budgetWarning}
        API-->>UI: 200 OK + transaction data
        
        UI->>UI: Animate new transaction card
        UI->>UI: Update dashboard charts
        alt Budget warning exists
            UI->>UI: Show budget warning notification
        end
        
        UI-->>User: Display success message<br/>& updated dashboard
    end
```

## Sequence Flow Explanation

### 1. User Input (Steps 1-2)
- User fills expense form with amount, description, and date
- Frontend validates input (required fields, positive amount, valid date)

### 2. API Request (Step 3)
- Frontend sends POST request to `/api/transactions/add`
- Includes JWT token in Authorization header
- Request body contains transaction details

### 3. Authentication (Steps 4-5)
- Auth middleware intercepts request
- Verifies JWT token signature and expiration
- Extracts userId from token payload
- If invalid: returns 401 error
- If valid: passes request to controller with userId

### 4. AI Categorization (Steps 6-10)
- Controller calls AI engine with transaction description
- AI engine performs multi-step analysis:
  - **Keyword Matching**: Checks for keywords (e.g., "grocery" → FOOD)
  - **Historical Patterns**: Queries user's past transactions
  - **Pattern Recognition**: Finds similar descriptions
- AI calculates category and confidence score (0-100%)
- Returns suggested category with confidence level

### 5. Transaction Creation (Steps 11-12)
- Controller creates transaction object with:
  - User ID (from token)
  - Amount, description, date (from request)
  - AI-suggested category
  - Auto-categorization confidence score
- Saves transaction to MongoDB
- Database returns saved transaction with generated `_id`

### 6. Budget Check (Steps 13-19)
- Controller calls budget service to check spending limits
- Budget service:
  - Finds user's budget for this category and month
  - Calculates total spent in this category this month
  - Updates budget's `spent` field
  - Checks if spent amount exceeds or approaches limit
- Returns warning if budget is 80%+ used or exceeded

### 7. Response & UI Update (Steps 20-25)
- Controller sends success response with:
  - Saved transaction data
  - Budget warning (if applicable)
- Frontend receives response
- UI updates with smooth animations:
  - New transaction card slides in
  - Dashboard charts update (pie, bar, line)
  - Budget progress bars animate
- If budget warning exists, shows notification
- User sees updated dashboard with new expense

## Alternative Flows

### A1: Invalid Token
- If JWT token is invalid/expired
- Auth middleware returns 401 Unauthorized
- User redirected to login page

### A2: Validation Error
- If form data is invalid (negative amount, missing fields)
- Frontend shows validation errors
- Request not sent to backend

### A3: Database Error
- If MongoDB connection fails
- Controller catches error
- Returns 500 Internal Server Error
- UI shows error message to user

### A4: AI Engine Failure
- If AI categorization fails
- Falls back to default category "UNCATEGORIZED"
- Confidence score set to 0%
- Transaction still saved successfully

## Timing Considerations

- **Frontend Validation**: Instant (<50ms)
- **API Request**: 100-300ms (network latency)
- **JWT Verification**: <10ms
- **AI Categorization**: 50-200ms (depends on history size)
- **Database Operations**: 20-100ms per query
- **Total Response Time**: ~200-600ms

## Security Measures

1. **JWT Authentication**: All requests require valid token
2. **User Isolation**: userId from token ensures users only access their data
3. **Input Validation**: Both frontend and backend validate data
4. **SQL Injection Prevention**: Mongoose parameterized queries
5. **Rate Limiting**: Prevent abuse (implemented in middleware)
