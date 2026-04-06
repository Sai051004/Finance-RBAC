const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Finance Data Processing API',
            version: '1.0.0',
            description: 'Advanced production-grade backend API built defensively for Role-Based record processing.',
        },
        servers: [
            { url: 'http://localhost:5000/api/v1', description: 'Development Server' }
        ],
        components: {
            schemas: {
                Record: {
                    type: 'object',
                    properties: {
                        amount: { type: 'number' },
                        type: { type: 'string', enum: ['INCOME', 'EXPENSE'] },
                        category: { type: 'string' },
                        date: { type: 'string', format: 'date-time' },
                        notes: { type: 'string' },
                        user: { type: 'string' }
                    }
                },
                User: {
                    type: 'object',
                    properties: {
                        name: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string', enum: ['VIEWER', 'ANALYST', 'ADMIN'] },
                        status: { type: 'string' }
                    }
                }
            },
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                }
            }
        },
        security: [{ bearerAuth: [] }]
    },
    apis: ['./src/routes/v1/*.js'], // Automatic extraction logic from jsdoc comments
};

const swaggerSpec = swaggerJSDoc(options);

const setupSwagger = (app) => {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

module.exports = setupSwagger;
