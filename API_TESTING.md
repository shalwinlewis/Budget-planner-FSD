# API Testing Collection

## Authentication Endpoints

### 1. Signup
```http
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "currency": "USD"
}
```

### 2. Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Get Profile
```http
GET http://localhost:5000/api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE
```

### 4. Update Profile
```http
PUT http://localhost:5000/api/auth/update
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "John Updated",
  "currency": "EUR"
}
```

---

## Transaction Endpoints

### 5. Add Transaction (with AI Categorization)
```http
POST http://localhost:5000/api/transactions/add
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "type": "expense",
  "amount": 150,
  "description": "Walmart groceries",
  "date": "2025-12-09"
}
```

### 6. Get Transactions
```http
GET http://localhost:5000/api/transactions?limit=20
Authorization: Bearer YOUR_TOKEN_HERE
```

### 7. Get Analytics
```http
GET http://localhost:5000/api/transactions/analytics?month=2025-12
Authorization: Bearer YOUR_TOKEN_HERE
```

### 8. Update Transaction
```http
PUT http://localhost:5000/api/transactions/TRANSACTION_ID
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "amount": 175,
  "description": "Updated description"
}
```

### 9. Delete Transaction
```http
DELETE http://localhost:5000/api/transactions/TRANSACTION_ID
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## Budget Endpoints

### 10. Create Budget
```http
POST http://localhost:5000/api/budgets
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "category": "FOOD",
  "limit": 500,
  "month": "2025-12"
}
```

### 11. Get Budgets
```http
GET http://localhost:5000/api/budgets?month=2025-12
Authorization: Bearer YOUR_TOKEN_HERE
```

### 12. Get Budget Warnings
```http
GET http://localhost:5000/api/budgets/warnings
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## Savings Goals Endpoints

### 13. Create Goal
```http
POST http://localhost:5000/api/goals
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "title": "Vacation Fund",
  "targetAmount": 2000,
  "deadline": "2025-12-31"
}
```

### 14. Get Goals
```http
GET http://localhost:5000/api/goals
Authorization: Bearer YOUR_TOKEN_HERE
```

### 15. Update Goal
```http
PUT http://localhost:5000/api/goals/GOAL_ID
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "currentAmount": 500
}
```

---

## Shared Groups Endpoints

### 16. Create Group
```http
POST http://localhost:5000/api/groups
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "groupName": "Family Budget"
}
```

### 17. Get User's Groups
```http
GET http://localhost:5000/api/groups
Authorization: Bearer YOUR_TOKEN_HERE
```

### 18. Join Group
```http
POST http://localhost:5000/api/groups/GROUP_ID/join
Authorization: Bearer YOUR_TOKEN_HERE
```

### 19. Get Group Transactions
```http
GET http://localhost:5000/api/groups/GROUP_ID/transactions
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## AI Endpoints

### 20. Get Monthly Summary
```http
GET http://localhost:5000/api/ai/summary?month=2025-12
Authorization: Bearer YOUR_TOKEN_HERE
```

### 21. Get Savings Suggestions
```http
GET http://localhost:5000/api/ai/suggestions
Authorization: Bearer YOUR_TOKEN_HERE
```

### 22. Get Category Suggestion
```http
GET http://localhost:5000/api/ai/categorize?description=uber%20ride
Authorization: Bearer YOUR_TOKEN_HERE
```

### 23. Get Spending Alerts
```http
GET http://localhost:5000/api/ai/alerts
Authorization: Bearer YOUR_TOKEN_HERE
```

---

## Admin Endpoints (Requires Admin Role)

### 24. Get All Users
```http
GET http://localhost:5000/api/admin/users?page=1&limit=20
Authorization: Bearer ADMIN_TOKEN_HERE
```

### 25. Get All Transactions
```http
GET http://localhost:5000/api/admin/transactions?page=1&limit=50
Authorization: Bearer ADMIN_TOKEN_HERE
```

### 26. Block/Unblock User
```http
PUT http://localhost:5000/api/admin/users/USER_ID/block
Authorization: Bearer ADMIN_TOKEN_HERE
```

### 27. Delete User
```http
DELETE http://localhost:5000/api/admin/users/USER_ID
Authorization: Bearer ADMIN_TOKEN_HERE
```

### 28. Get System Analytics
```http
GET http://localhost:5000/api/admin/analytics
Authorization: Bearer ADMIN_TOKEN_HERE
```

---

## Test Workflow

1. **Signup** → Get token
2. **Add Transactions** → Test AI categorization
3. **Create Budget** → Test budget warnings
4. **Create Goal** → Test progress tracking
5. **Get AI Suggestions** → Verify recommendations
6. **Create Group** → Test shared budgets
7. **Update to Admin** → Test admin features

## Expected AI Categorization Results

- "Walmart groceries" → FOOD (70-80% confidence)
- "Uber ride" → TRANSPORT (70-80% confidence)
- "Netflix subscription" → ENTERTAINMENT (70-80% confidence)
- "Electric bill" → UTILITIES (70-80% confidence)
- "Doctor appointment" → HEALTHCARE (70-80% confidence)
