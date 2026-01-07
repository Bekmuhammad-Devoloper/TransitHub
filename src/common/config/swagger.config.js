import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'TransitHub API Documentation',
            version: '3.0.0',
            description: 'Comprehensive API documentation for TransitHub - A complete transportation management system with UUID support',
            contact: {
                name: 'TransitHub Team',
                email: 'support@transithub.com'
            },
            license: {
                name: 'MIT',
                url: 'https://opensource.org/licenses/MIT'
            }
        },
        servers: [
            {
                url: 'http://localhost:7777/api/v1',
                description: 'Development server'
            },
            {
                url: 'https://api.transithub.com/api/v1',
                description: 'Production server'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'Enter JWT token'
                }
            },
            schemas: {
                Error: {
                    type: 'object',
                    properties: {
                        statusCode: {
                            type: 'integer',
                            example: 400
                        },
                        message: {
                            type: 'string',
                            example: 'Error message'
                        }
                    }
                },
                Success: {
                    type: 'object',
                    properties: {
                        statusCode: {
                            type: 'integer',
                            example: 200
                        },
                        data: {
                            type: 'object'
                        }
                    }
                },

                // Authentication / Auth DTOs
                RegisterDto: {
                    type: 'object',
                    required: ['full_name','email','password','phone'],
                    properties: {
                        full_name: { type: 'string', example: 'John Doe' },
                        email: { type: 'string', format: 'email', example: 'john@example.com' },
                        password: { type: 'string', example: 'P@ssw0rd' },
                        phone: { type: 'string', example: '+998901234567' },
                        role: { type: 'string', example: 'client' },
                        status: { type: 'string', example: 'active' }
                    }
                },
                LoginDto: {
                    type: 'object',
                    required: ['email','password'],
                    properties: {
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string' }
                    }
                },

                // Users
                CreateUserDto: {
                    type: 'object',
                    required: ['full_name','email','password','phone'],
                    properties: {
                        full_name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string' },
                        phone: { type: 'string' },
                        role: { type: 'string', example: 'client' },
                        status: { type: 'string', example: 'active' }
                    }
                },
                UpdateUserDto: {
                    type: 'object',
                    properties: {
                        full_name: { type: 'string' },
                        email: { type: 'string', format: 'email' },
                        password: { type: 'string' },
                        phone: { type: 'string' },
                        role: { type: 'string' },
                        status: { type: 'string' }
                    }
                },

                // Drivers
                CreateDriverDto: {
                    type: 'object',
                    required: ['license_number','license_category','user_id','license_expiry','experience_years','raiting','current_status','assigned_vehicle_id'],
                    properties: {
                        license_number: { type: 'string' },
                        license_category: { type: 'string' },
                        user_id: { type: 'string', format: 'uuid' },
                        license_expiry: { type: 'string', format: 'date' },
                        experience_years: { type: 'integer' },
                        raiting: { type: 'number' },
                        current_status: { type: 'string' },
                        assigned_vehicle_id: { type: 'string', format: 'uuid' }
                    }
                },

                // Clients
                CreateClientDto: {
                    type: 'object',
                    required: ['user_id','company_name','inn','address','balance','discount_percent'],
                    properties: {
                        user_id: { type: 'integer' },
                        company_name: { type: 'string' },
                        inn: { type: 'string' },
                        address: { type: 'string' },
                        balance: { type: 'number' },
                        discount_percent: { type: 'number' }
                    }
                },

                // Vehicles (basic)
                CreateVehicleDto: {
                    type: 'object',
                    properties: {
                        plate_number: { type: 'string' },
                        model: { type: 'string' },
                        manufacturer: { type: 'string' },
                        year: { type: 'integer' },
                        capacity: { type: 'number' },
                        status: { type: 'string' }
                    }
                },

                // Orders (basic calculate)
                CalculatePriceDto: {
                    type: 'object',
                    properties: {
                        distance: { type: 'number' },
                        cargo_weight: { type: 'number' },
                        cargo_volume: { type: 'number' }
                    }
                }
            },
            responses: {
                UnauthorizedError: {
                    description: 'Access token is missing or invalid',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error'
                            },
                            example: {
                                statusCode: 401,
                                message: 'Unauthorized'
                            }
                        }
                    }
                },
                ForbiddenError: {
                    description: 'Access forbidden - insufficient permissions',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error'
                            },
                            example: {
                                statusCode: 403,
                                message: 'Forbidden'
                            }
                        }
                    }
                },
                NotFoundError: {
                    description: 'Resource not found',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error'
                            },
                            example: {
                                statusCode: 404,
                                message: 'Not found'
                            }
                        }
                    }
                },
                ValidationError: {
                    description: 'Validation error',
                    content: {
                        'application/json': {
                            schema: {
                                $ref: '#/components/schemas/Error'
                            },
                            example: {
                                statusCode: 400,
                                message: 'Validation failed'
                            }
                        }
                    }
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ],
        tags: [
            {
                name: 'Authentication',
                description: 'User authentication endpoints'
            },
            {
                name: 'Users',
                description: 'User management endpoints'
            },
            {
                name: 'Drivers',
                description: 'Driver management endpoints'
            },
            {
                name: 'Clients',
                description: 'Client management endpoints'
            },
            {
                name: 'Vehicles',
                description: 'Vehicle management endpoints'
            },
            {
                name: 'Vehicle Maintenance',
                description: 'Vehicle maintenance tracking endpoints'
            },
            {
                name: 'Orders',
                description: 'Order management endpoints'
            },
            {
                name: 'Routes',
                description: 'Route management endpoints'
            },
            {
                name: 'Payments',
                description: 'Payment management endpoints'
            },
            {
                name: 'Expenses',
                description: 'Expense tracking endpoints'
            },
            {
                name: 'Notifications',
                description: 'Notification management endpoints'
            },
            {
                name: 'Reports',
                description: 'Reporting and analytics endpoints'
            }
        ]
    },
    apis: [
        './src/modules/**/*.routes.js',
        './src/modules/**/*.controller.js'
    ]
};

const swaggerSpec = swaggerJsdoc(options);

export { swaggerSpec, swaggerUi };
