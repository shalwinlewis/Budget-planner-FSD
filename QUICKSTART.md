# Budget Planner - Quick Start Guide

## Prerequisites
- Node.js v16+ installed
- MongoDB installed and running

## Setup Instructions

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Configure Environment Variables

**Backend (.env):**
```env
MONGODB_URI=mongodb://localhost:27017/budget-planner
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

```bash
mongod
```

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

Server runs on: http://localhost:5000

### 5. Start Frontend Server

```bash
cd frontend
npm run dev
```

Frontend runs on: http://localhost:5173

## Testing the Application

### 1. Create Account
- Navigate to http://localhost:5173
- Click "Sign up"
- Fill in: Name, Email, Password, Currency
- Click "Sign Up"

### 2. Test Dashboard
- View stats cards (Income, Expenses, Savings)
- Check AI suggestions panel
- View charts (initially empty)

### 3. Add Transaction
- Click "+ Add Transaction"
- Fill form:
  - Type: Expense
  - Amount: 150
  - Description: "Walmart groceries"
  - Date: Today
- Click "Add"
- AI should categorize as "FOOD"
- Transaction appears in list
- Charts update

### 4. Create Budget
Use API or add budget creation UI:
```bash
curl -X POST http://localhost:5000/api/budgets \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"category":"FOOD","limit":500,"month":"2025-12"}'
```

### 5. Create Savings Goal
```bash
curl -X POST http://localhost:5000/api/goals \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Vacation","targetAmount":2000,"deadline":"2025-12-31"}'
```

### 6. Test AI Features
- Add multiple transactions
- View AI suggestions: http://localhost:5000/api/ai/suggestions
- Check monthly summary: http://localhost:5000/api/ai/summary

### 7. Test Admin Dashboard
- Update user role to admin in MongoDB:
```javascript
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```
- Navigate to http://localhost:5173/admin
- View system analytics
- Manage users

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in backend/.env

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Vite will prompt for alternative port

### Dependencies Not Found
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
- Ensure backend CORS is enabled (already configured)
- Check VITE_API_URL in frontend/.env

## API Testing with Postman/Thunder Client

Import these endpoints:

**Auth:**
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/auth/me (requires token)

**Transactions:**
- POST /api/transactions/add (requires token)
- GET /api/transactions (requires token)
- GET /api/transactions/analytics (requires token)

**AI:**
- GET /api/ai/suggestions (requires token)
- GET /api/ai/summary (requires token)
- GET /api/ai/categorize?description=grocery (requires token)

## Default Test Data

After signup, you can add test transactions:
1. Salary - $5000 (Income)
2. Walmart groceries - $150 (Expense → FOOD)
3. Uber ride - $25 (Expense → TRANSPORT)
4. Netflix subscription - $15 (Expense → ENTERTAINMENT)
5. Electric bill - $80 (Expense → UTILITIES)

This will populate charts and trigger AI suggestions.

## Production Deployment

See README.md for deployment instructions to:
- Backend: Render/Railway
- Frontend: Vercel
- Database: MongoDB Atlas
