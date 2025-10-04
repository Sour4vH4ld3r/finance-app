# Finance Manager API - Swagger Documentation Guide

## Overview

Swagger (OpenAPI) has been successfully installed and configured for your Finance Manager API. This provides interactive API documentation where you can test endpoints directly from your browser.

## Access Points

- **API Server**: http://localhost:5001
- **Swagger UI**: http://localhost:5001/api-docs
- **API Endpoints**: http://localhost:5001/api

## Features

### Interactive Documentation
- View all available API endpoints
- See request/response schemas
- Test API calls directly in the browser
- View example requests and responses

### Documented Endpoints

Currently documented routes include:

#### Transactions
- **GET** `/api/transactions/{userId}` - Get all transactions for a user
- **POST** `/api/transactions` - Create a new transaction
- **DELETE** `/api/transactions/{userId}/{id}` - Delete a transaction

#### Budget
- **GET** `/api/budget/{userId}` - Get budget for a user
- **PUT** `/api/budget/{userId}` - Update budget
- **DELETE** `/api/budget/{userId}` - Delete budget

#### Users
- **POST** `/api/users/sync` - Sync user data from Clerk

## How to Use

1. **Start the server**: The server runs on port 5001
2. **Open Swagger UI**: Navigate to http://localhost:5001/api-docs in your browser
3. **Explore endpoints**: Browse through available API routes
4. **Try it out**: Click "Try it out" on any endpoint to test it
5. **Execute requests**: Fill in required parameters and click "Execute"

## Adding More Documentation

To add Swagger documentation to additional routes, add JSDoc comments above your route handlers:

```javascript
/**
 * @swagger
 * /api/your-route:
 *   get:
 *     summary: Description of your endpoint
 *     tags: [YourTag]
 *     parameters:
 *       - in: path
 *         name: paramName
 *         required: true
 *         schema:
 *           type: string
 *         description: Parameter description
 *     responses:
 *       200:
 *         description: Success response
 */
router.get('/your-route', async (req, res) => {
  // Your route logic
});
```

## Configuration Files

- **swagger.cjs**: Main Swagger configuration with schemas
- **server/server.cjs**: Swagger UI integration
- **routes/*.cjs**: Route-level documentation annotations

## Schemas

Pre-defined schemas in the configuration:
- **Transaction**: Transaction data model
- **Budget**: Budget data model
- **User**: User data model
- **Error**: Standard error response

## Benefits

1. **Developer-Friendly**: Easy-to-understand API reference
2. **Testing**: Test endpoints without external tools
3. **Documentation**: Auto-generated docs from code
4. **Validation**: See required fields and data types
5. **Standards**: OpenAPI 3.0 compliant

## Next Steps

Consider adding:
- Authentication documentation (Bearer tokens)
- More detailed error responses
- Request/response examples
- Rate limiting documentation
- Webhook documentation (if applicable)

## Port Configuration

The server uses **port 5001** to avoid conflicts with macOS ControlCenter which uses port 5000.

If you need to change the port:
1. Update `.env` file: `PORT=your_port`
2. Update `swagger.cjs`: Change server URL
3. Update `src/services/api.js`: Change API_URL fallback
4. Restart server and frontend
