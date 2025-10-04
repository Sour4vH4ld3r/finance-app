# Troubleshooting Guide - Finance Manager App

## Current Status

✅ **Server**: Running on http://localhost:5001
✅ **Frontend**: Running on http://localhost:5173  
✅ **MongoDB**: Connected to finance_manager database
✅ **Collections**: transactions, budgets, users
✅ **CORS**: Configured for ports 5173 and 5174

## Common Issues & Solutions

### Issue 1: Transactions Not Being Added

#### Symptoms
- Transaction form submits but nothing appears
- No error messages shown
- API calls seem to complete but data doesn't persist

#### Solutions

**A. Check Browser Console**
```
Open Browser DevTools (F12) → Console Tab
Look for errors related to:
- CORS errors
- Failed fetch requests
- API URL mismatches
```

**B. Verify API Connection**
```bash
# Test health endpoint
curl http://localhost:5001/health

# Test transaction creation
curl -X POST http://localhost:5001/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "test_user",
    "type": "expense",
    "category": "Food",
    "amount": 25.50,
    "description": "Test transaction"
  }'
```

**C. Check Environment Variables**
```bash
# Verify .env file has correct values
cat .env | grep API_URL
# Should show: VITE_API_URL=http://localhost:5001/api

# Restart frontend if changed
npm run dev
```

**D. Clear Browser Cache**
```
1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"
```

### Issue 2: Page Won't Load / Blank Screen

#### Symptoms
- White/blank screen after login
- App stuck on loading
- No React components rendering

#### Solutions

**A. Check Frontend Console**
```javascript
// Look for these errors:
- "Missing Clerk Publishable Key"
- "Context used outside provider"
- Network errors to localhost:5001
```

**B. Verify Clerk Configuration**
```bash
# Check .env has Clerk key
cat .env | grep CLERK
# Should show: VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

**C. Check Server Logs**
```bash
# View server output
tail -f /tmp/server-final.log

# Should see:
# ✅ MongoDB Connected
# 🚀 Server is running on port 5001
```

**D. Restart Both Services**
```bash
# Kill all node processes
killall node

# Start server
cd server && node server.cjs &

# Start frontend (in new terminal)
npm run dev
```

### Issue 3: CORS Errors

#### Symptoms
```
Access to fetch at 'http://localhost:5001/api/...' from origin 
'http://localhost:5173' has been blocked by CORS policy
```

#### Solutions

**A. Verify Server CORS Config**
Server should include both ports 5173 and 5174 in allowed origins.
File: `server/server.cjs` (already configured)

**B. Check Request Headers**
Ensure frontend requests include:
```javascript
headers: {
  'Content-Type': 'application/json'
}
```

**C. Test with curl**
```bash
# If this works but browser doesn't, it's a CORS issue
curl -X POST http://localhost:5001/api/transactions \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:5173" \
  -d '{"userId":"test","type":"expense","category":"Food","amount":10,"description":"Test"}'
```

### Issue 4: MongoDB Connection Errors

#### Symptoms
```
❌ MongoDB Connection Error
```

#### Solutions

**A. Check .env File**
```bash
# Verify MONGODB_URI is set correctly
cat .env | grep MONGODB_URI
```

**B. Test Connection**
```bash
cd server && node test-db.cjs
# Should show: ✅ Connected to MongoDB
```

**C. Verify Network Access**
- Check MongoDB Atlas whitelist includes your IP
- Verify database user credentials are correct

### Issue 5: User Authentication Issues

#### Symptoms
- Can't sign in
- Redirected back to sign-in repeatedly
- User data not syncing

#### Solutions

**A. Check Clerk Configuration**
```javascript
// Verify in browser console:
console.log(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);
// Should show: pk_test_...
```

**B. Check User Sync Endpoint**
```bash
# Monitor server logs when signing in
tail -f /tmp/server-final.log
# Should see: POST /api/users/sync
```

**C. Clear Clerk Cache**
```javascript
// In browser console:
localStorage.clear();
// Then refresh page and sign in again
```

## Debugging Commands

### Check Running Processes
```bash
# Check what's running on port 5001
lsof -i :5001

# Check what's running on port 5173
lsof -i :5173

# List all node processes
ps aux | grep node
```

### View Logs
```bash
# Server logs
tail -f /tmp/server-final.log

# Frontend logs (if redirected)
tail -f /tmp/dev.log
```

### Test API Endpoints
```bash
# Health check
curl http://localhost:5001/health

# Get all endpoints info
curl http://localhost:5001/

# Get transactions for a user
curl http://localhost:5001/api/transactions/USER_ID

# Create transaction
curl -X POST http://localhost:5001/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID",
    "type": "expense",
    "category": "Food",
    "amount": 25.50,
    "description": "Test"
  }'
```

### Database Inspection
```bash
# Run database test script
cd server && node test-db.cjs

# Should show:
# - Collections: transactions, budgets, users
# - Document counts
# - Sample data
```

## Quick Reset

If nothing else works, do a full reset:

```bash
# 1. Stop all processes
killall node

# 2. Clear caches
rm -rf node_modules/.vite
rm -rf dist

# 3. Reinstall dependencies (if needed)
# npm install

# 4. Start server
cd server && node server.cjs > /tmp/server.log 2>&1 &

# 5. Wait 3 seconds
sleep 3

# 6. Start frontend
npm run dev

# 7. Clear browser cache and reload page
```

## API Endpoints Reference

### Base URL
```
http://localhost:5001/api
```

### Transactions
- `GET /transactions/:userId` - Get all transactions
- `POST /transactions` - Create transaction
- `PUT /transactions/:userId/:id` - Update transaction
- `DELETE /transactions/:userId/:id` - Delete transaction

### Budget
- `GET /budget/:userId` - Get budget
- `PUT /budget/:userId` - Update budget
- `DELETE /budget/:userId` - Delete budget

### Users
- `POST /users/sync` - Sync user from Clerk

### Documentation
- `GET /api-docs` - Swagger UI

### Health
- `GET /health` - Server health status

## Still Having Issues?

1. **Check browser console** for JavaScript errors
2. **Check server logs** at `/tmp/server-final.log`
3. **Verify environment variables** in `.env` file
4. **Test API directly** with curl commands above
5. **Check MongoDB Atlas** dashboard for connection issues

## Contact Information

For persistent issues:
- Check GitHub issues
- Review API documentation at http://localhost:5001/api-docs
- Verify all environment variables are set correctly
