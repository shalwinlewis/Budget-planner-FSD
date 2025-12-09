# Budget Planner - Deployment Guide

## 📋 Prerequisites

### Required Software
- **Node.js** v16 or higher ([Download](https://nodejs.org/))
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community))
- **Git** (optional, for version control)

### MongoDB Installation

#### Windows
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Complete" installation
4. Install MongoDB as a Windows Service
5. Verify installation:
   ```powershell
   mongod --version
   ```

#### macOS
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu)
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

---

## 🚀 Local Development Setup

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2: Configure Environment Variables

**Backend** - Create `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/budget-planner
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
PORT=5000
NODE_ENV=development
```

**Frontend** - Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB

**Windows:**
```powershell
# If installed as service, it should auto-start
# Otherwise:
mongod
```

**macOS/Linux:**
```bash
# If using brew (macOS):
brew services start mongodb-community

# Or manually:
mongod --dbpath /path/to/data/directory
```

### Step 4: Start Development Servers

**Option A: Using Startup Script (Windows)**
```bash
start-dev.bat
```

**Option B: Manual Start**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Step 5: Access Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/

---

## 🌐 Production Deployment

### Option 1: Vercel (Frontend) + Render (Backend) + MongoDB Atlas

#### A. MongoDB Atlas Setup
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create new cluster (M0 Free tier)
4. Create database user
5. Whitelist IP: `0.0.0.0/0` (allow from anywhere)
6. Get connection string:
   ```
   mongodb+srv://username:password@cluster.mongodb.net/budget-planner?retryWrites=true&w=majority
   ```

#### B. Backend Deployment (Render)
1. Push code to GitHub
2. Go to https://render.com
3. Create new Web Service
4. Connect GitHub repository
5. Configure:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Environment Variables**:
     ```
     MONGODB_URI=<your-atlas-connection-string>
     JWT_SECRET=<generate-secure-random-string>
     PORT=5000
     NODE_ENV=production
     ```
6. Deploy
7. Note your backend URL: `https://your-app.onrender.com`

#### C. Frontend Deployment (Vercel)
1. Push code to GitHub
2. Go to https://vercel.com
3. Import GitHub repository
4. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**:
     ```
     VITE_API_URL=https://your-app.onrender.com/api
     ```
5. Deploy
6. Your app is live at: `https://your-app.vercel.app`

---

### Option 2: Railway (Full Stack)

1. Go to https://railway.app
2. Create new project
3. Add MongoDB plugin
4. Deploy backend:
   - Add service from GitHub
   - Root directory: `backend`
   - Start command: `npm start`
   - Environment variables:
     ```
     MONGODB_URI=${{MongoDB.MONGO_URL}}
     JWT_SECRET=<secure-random-string>
     NODE_ENV=production
     ```
5. Deploy frontend:
   - Add service from GitHub
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Start command: `npm run preview`
   - Environment variables:
     ```
     VITE_API_URL=<backend-railway-url>/api
     ```

---

### Option 3: DigitalOcean App Platform

1. Push code to GitHub
2. Go to https://cloud.digitalocean.com/apps
3. Create new app
4. Add MongoDB database (or use Atlas)
5. Configure backend component:
   - Source: GitHub repository
   - Source directory: `backend`
   - Build command: `npm install`
   - Run command: `npm start`
6. Configure frontend component:
   - Source: GitHub repository
   - Source directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
7. Set environment variables
8. Deploy

---

## 🔒 Security Checklist for Production

### Backend
- ✅ Change `JWT_SECRET` to strong random string (min 32 characters)
- ✅ Use MongoDB Atlas with authentication
- ✅ Enable CORS only for your frontend domain
- ✅ Set `NODE_ENV=production`
- ✅ Use HTTPS (automatic on Render/Vercel)
- ✅ Enable rate limiting (already configured)
- ✅ Keep dependencies updated

### Frontend
- ✅ Update `VITE_API_URL` to production backend URL
- ✅ Remove console.logs in production
- ✅ Enable production build optimizations

### Database
- ✅ Use strong database password
- ✅ Enable MongoDB authentication
- ✅ Restrict IP whitelist (if possible)
- ✅ Regular backups (Atlas does this automatically)

---

## 📊 Post-Deployment Testing

### 1. Test Authentication
```bash
# Signup
curl -X POST https://your-backend-url/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","currency":"USD"}'

# Login
curl -X POST https://your-backend-url/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### 2. Test Transaction with AI
```bash
curl -X POST https://your-backend-url/api/transactions/add \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"type":"expense","amount":50,"description":"Walmart groceries","date":"2025-12-09"}'
```

### 3. Test Frontend
1. Visit your Vercel URL
2. Create account
3. Add transactions
4. Verify charts display
5. Check AI suggestions
6. Test budget warnings

---

## 🔧 Troubleshooting

### MongoDB Connection Issues
**Error**: `MongoNetworkError: failed to connect`
- Verify MongoDB is running: `mongod --version`
- Check connection string in `.env`
- For Atlas: Verify IP whitelist includes your IP

### CORS Errors
**Error**: `Access-Control-Allow-Origin`
- Update CORS configuration in `backend/server.js`
- Add your frontend URL to allowed origins

### Port Already in Use
**Error**: `EADDRINUSE: address already in use`
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📈 Monitoring & Maintenance

### Backend Monitoring
- Use Render/Railway built-in logs
- Monitor API response times
- Track error rates
- Set up uptime monitoring (e.g., UptimeRobot)

### Database Monitoring
- MongoDB Atlas provides built-in monitoring
- Track query performance
- Monitor storage usage
- Set up alerts for high CPU/memory

### Frontend Monitoring
- Vercel Analytics (built-in)
- Google Analytics (optional)
- Error tracking with Sentry (optional)

---

## 🔄 CI/CD Setup (Optional)

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Install Backend Dependencies
        run: cd backend && npm install
      
      - name: Install Frontend Dependencies
        run: cd frontend && npm install
      
      - name: Run Tests
        run: cd backend && npm test
      
      - name: Deploy to Render
        run: echo "Render auto-deploys on push"
      
      - name: Deploy to Vercel
        run: echo "Vercel auto-deploys on push"
```

---

## 📝 Environment Variables Reference

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/budget-planner` |
| `JWT_SECRET` | Secret for JWT signing | `your_super_secret_key_min_32_chars` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` or `production` |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

---

## 🎯 Performance Optimization

### Backend
- Enable MongoDB indexes (already configured)
- Use connection pooling
- Implement caching (Redis) for frequent queries
- Compress responses with gzip

### Frontend
- Code splitting with React.lazy
- Image optimization
- Lazy load charts
- Service worker for offline support

---

## 📞 Support & Resources

- **Documentation**: See README.md and QUICKSTART.md
- **API Reference**: See API_TESTING.md
- **UML Diagrams**: See diagrams/ folder
- **Issues**: Create GitHub issue

---

**Deployment Status**: ✅ Ready for Production
