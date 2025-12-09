# Budget Planner - Professional MERN Stack Application

A comprehensive personal and shared finance management system with AI-powered recommendations, built using the MERN stack (MongoDB, Express.js, React, Node.js).

## 🌟 Features

### User Features
- ✅ **Income & Expense Tracking** - Track all financial transactions with categories
- 🤖 **AI Auto-Categorization** - Smart category suggestions based on transaction descriptions and historical patterns
- 💰 **Savings Goals** - Set and track progress towards financial goals
- 📊 **Budget Limits** - Set monthly spending limits with real-time warnings
- 👥 **Shared Budgets** - Create and manage shared budgets with family/teams
- 📈 **Visual Analytics** - Beautiful charts (Pie, Bar, Line) using Recharts
- 🎯 **AI Financial Advisor** - Personalized savings suggestions and monthly summaries
- 💱 **Multi-Currency Support** - Support for USD, INR, EUR, GBP, JPY, AUD, CAD, CHF

### Admin Features
- 👤 **User Management** - View, block, and delete users
- 📊 **System Analytics** - Platform-wide statistics and insights
- 💳 **Transaction Oversight** - View all platform transactions
- 📈 **Usage Reports** - Platform volume and activity metrics

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **AI Engine** - Custom rule-based categorization and recommendations

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **TailwindCSS** - Styling with custom animations
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Axios** - HTTP client

## 📁 Project Structure

```
budget-planner-fsd/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── SavingsGoal.js
│   │   ├── SharedGroup.js
│   │   └── Budget.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── budgetController.js
│   │   ├── savingsController.js
│   │   ├── groupController.js
│   │   ├── aiController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── transactions.js
│   │   ├── budgets.js
│   │   ├── savings.js
│   │   ├── groups.js
│   │   ├── ai.js
│   │   └── admin.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   └── aiEngine.js
│   ├── .env
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env
│   ├── tailwind.config.js
│   └── package.json
└── diagrams/
    ├── ERD.md
    ├── UseCase.md
    ├── Sequence.md
    ├── Class.md
    └── DFD.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd budget-planner-fsd
```

#### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/budget-planner
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
mongod
```

Start backend server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

#### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create `.env` file in frontend directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📖 API Documentation

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/update` - Update user profile (Protected)

### Transactions
- `POST /api/transactions/add` - Add transaction with AI categorization (Protected)
- `GET /api/transactions` - Get user transactions (Protected)
- `GET /api/transactions/analytics` - Get analytics (Protected)
- `PUT /api/transactions/:id` - Update transaction (Protected)
- `DELETE /api/transactions/:id` - Delete transaction (Protected)

### Budgets
- `POST /api/budgets` - Create budget (Protected)
- `GET /api/budgets` - Get budgets (Protected)
- `GET /api/budgets/warnings` - Get budget warnings (Protected)
- `PUT /api/budgets/:id` - Update budget (Protected)
- `DELETE /api/budgets/:id` - Delete budget (Protected)

### Savings Goals
- `POST /api/goals` - Create goal (Protected)
- `GET /api/goals` - Get goals (Protected)
- `PUT /api/goals/:id` - Update goal (Protected)
- `DELETE /api/goals/:id` - Delete goal (Protected)

### Shared Groups
- `POST /api/groups` - Create group (Protected)
- `GET /api/groups` - Get user's groups (Protected)
- `GET /api/groups/:id` - Get group details (Protected)
- `POST /api/groups/:id/join` - Join group (Protected)
- `GET /api/groups/:id/transactions` - Get group transactions (Protected)
- `DELETE /api/groups/:id/leave` - Leave group (Protected)

### AI Recommendations
- `GET /api/ai/summary` - Get monthly summary (Protected)
- `GET /api/ai/suggestions` - Get savings suggestions (Protected)
- `GET /api/ai/categorize` - Get category suggestion (Protected)
- `GET /api/ai/alerts` - Get spending alerts (Protected)

### Admin
- `GET /api/admin/users` - Get all users (Admin)
- `GET /api/admin/transactions` - Get all transactions (Admin)
- `PUT /api/admin/users/:id/block` - Block/unblock user (Admin)
- `DELETE /api/admin/users/:id` - Delete user (Admin)
- `GET /api/admin/analytics` - Get system analytics (Admin)

## 🤖 AI Features

### Auto-Categorization
The AI engine analyzes transaction descriptions using:
1. **Keyword Matching** - Matches keywords to predefined categories
2. **Historical Pattern Analysis** - Learns from user's past categorizations
3. **Confidence Scoring** - Provides 0-100% confidence score

### Monthly Summary
Generates comprehensive financial reports including:
- Total income vs expenses
- Category-wise breakdown
- Savings rate
- Comparison with previous month

### Smart Suggestions
Provides personalized recommendations:
- Identify high-spending categories
- Calculate potential savings
- Detect unusual spending patterns
- Recommend budget adjustments

## 🎨 UI Features

- **Modern Gradient Design** - Vibrant colors and smooth gradients
- **Glassmorphism Effects** - Modern glass-card design
- **Smooth Animations** - Fade-in, slide-up, and pulse animations
- **Responsive Charts** - Interactive Recharts visualizations
- **Dark Mode Ready** - TailwindCSS dark mode support
- **Custom Fonts** - Google Fonts (Inter)

## 📊 Database Schema

### Collections
1. **Users** - User accounts with authentication
2. **Transactions** - Income and expense records
3. **SavingsGoals** - Savings targets and progress
4. **Budgets** - Monthly spending limits
5. **SharedGroups** - Shared budget groups

See `diagrams/ERD.md` for detailed schema.

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes with middleware
- Rate limiting (100 requests per 15 minutes)
- Helmet.js security headers
- CORS enabled
- Input validation

## 🧪 Testing

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

## 📦 Deployment

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect to Render/Railway
3. Set environment variables
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Connect to Vercel
3. Set `VITE_API_URL` environment variable
4. Deploy

### Database (MongoDB Atlas)
1. Create cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`

## 👥 Default Admin Account

To create an admin account, manually update a user's role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## 📝 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email support@budgetplanner.com or open an issue on GitHub.

---

**Built with ❤️ using MERN Stack**
