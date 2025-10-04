const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Finance Manager API',
      version: '1.0.0',
      description: 'A comprehensive API for managing personal finances, transactions, and budgets',
      contact: {
        name: 'API Support',
        email: 'support@financemanager.com'
      },
    },
    servers: [
      {
        url: 'http://localhost:5001',
        description: 'Development server',
      },
    ],
    components: {
      schemas: {
        Transaction: {
          type: 'object',
          required: ['userId', 'description', 'amount', 'category', 'type'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated transaction ID',
              example: '507f1f77bcf86cd799439011'
            },
            userId: {
              type: 'string',
              description: 'User identifier from Clerk',
              example: 'user_2abc123xyz'
            },
            description: {
              type: 'string',
              description: 'Transaction description',
              example: 'Grocery shopping'
            },
            amount: {
              type: 'number',
              description: 'Transaction amount',
              example: 45.50
            },
            category: {
              type: 'string',
              description: 'Transaction category',
              example: 'Food'
            },
            type: {
              type: 'string',
              enum: ['income', 'expense'],
              description: 'Transaction type',
              example: 'expense'
            },
            date: {
              type: 'string',
              format: 'date-time',
              description: 'Transaction date',
              example: '2024-01-15T10:30:00.000Z'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record update timestamp'
            }
          }
        },
        Budget: {
          type: 'object',
          required: ['userId', 'category', 'limit'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated budget ID',
              example: '507f1f77bcf86cd799439012'
            },
            userId: {
              type: 'string',
              description: 'User identifier from Clerk',
              example: 'user_2abc123xyz'
            },
            category: {
              type: 'string',
              description: 'Budget category',
              example: 'Food'
            },
            limit: {
              type: 'number',
              description: 'Budget limit amount',
              example: 500
            },
            spent: {
              type: 'number',
              description: 'Amount spent in this category',
              example: 325.50
            },
            period: {
              type: 'string',
              enum: ['monthly', 'weekly', 'yearly'],
              description: 'Budget period',
              example: 'monthly'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record update timestamp'
            }
          }
        },
        User: {
          type: 'object',
          required: ['clerkId', 'email'],
          properties: {
            _id: {
              type: 'string',
              description: 'Auto-generated user ID',
              example: '507f1f77bcf86cd799439013'
            },
            clerkId: {
              type: 'string',
              description: 'Clerk user identifier',
              example: 'user_2abc123xyz'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'User email address',
              example: 'user@example.com'
            },
            firstName: {
              type: 'string',
              description: 'User first name',
              example: 'John'
            },
            lastName: {
              type: 'string',
              description: 'User last name',
              example: 'Doe'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Record update timestamp'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              example: 'Error message description'
            },
            error: {
              type: 'string',
              example: 'Detailed error information'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.cjs'], // Path to the API routes
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
