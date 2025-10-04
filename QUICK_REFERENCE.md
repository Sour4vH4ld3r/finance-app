# Quick Reference Card

## 🚀 Starting the App

```bash
# Option 1: One command startup
./start-app.sh

# Option 2: Manual start
cd server && node server.cjs &    # Start backend
cd .. && npm run dev               # Start frontend
```

## 🛑 Stopping the App

```bash
killall node
```

## 📍 URLs

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:5173 |
| **API** | http://localhost:5001 |
| **API Docs** | http://localhost:5001/api-docs |
| **Health Check** | http://localhost:5001/health |

## 🔍 Checking Status

```bash
# Quick health check
curl http://localhost:5001/health

# Check what's running
lsof -i :5001  # Backend
lsof -i :5173  # Frontend

# View logs
tail -f /tmp/server.log    # Server
tail -f /tmp/dev.log       # Frontend
```

## 🧪 Testing API

```bash
# Test connection
curl http://localhost:5001/

# Get transactions
curl http://localhost:5001/api/transactions/USER_ID

# Create transaction
curl -X POST http://localhost:5001/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test_user",
    "type": "expense",
    "category": "Food",
    "amount": 25.50,
    "description": "Lunch"
  }'
```

## 💾 Database

```bash
# Test MongoDB connection
cd server && node test-db.cjs

# Check collections and data count
```

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port already in use | `lsof -ti:5001 \| xargs kill -9` |
| Frontend not loading | Clear browser cache (Cmd+Shift+R) |
| CORS errors | Restart server, check browser console |
| API not responding | Check `tail -f /tmp/server.log` |
| MongoDB connection | Verify .env has `MONGODB_URI` |

## 📝 Environment Variables

Required in `.env` file:

```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
MONGODB_URI=mongodb+srv://...
PORT=5001
NODE_ENV=development
VITE_API_URL=http://localhost:5001/api
```

## 🔑 Key Features

- ✅ User authentication (Clerk)
- ✅ Transaction management (Create, Read, Update, Delete)
- ✅ Budget tracking
- ✅ Category-based expenses
- ✅ Income vs expense tracking
- ✅ Real-time balance calculation
- ✅ MongoDB persistence
- ✅ Interactive API documentation

## 📚 Documentation Files

- `FIXES_APPLIED.md` - All fixes explained
- `TROUBLESHOOTING.md` - Detailed debugging
- `server/SWAGGER_GUIDE.md` - API documentation guide
- `QUICK_REFERENCE.md` - This file

## 🎯 Next Steps

1. Sign in at http://localhost:5173
2. Add your first transaction
3. Set up your budget
4. Explore the API docs at /api-docs
5. Check your data in MongoDB Atlas

## 💡 Tips

- Use Swagger UI to test API endpoints
- Check browser console for React errors
- Monitor server logs for API issues
- Use health endpoint to verify server status
- Database has 12 sample transactions already

---

**Quick Help**: If stuck, check `TROUBLESHOOTING.md` for detailed solutions!
