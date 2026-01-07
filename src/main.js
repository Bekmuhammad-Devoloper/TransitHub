import express from 'express';
import { modulesRouter } from './modules/modules.routes.js';
import cors from 'cors';
import { config } from './common/config/index.js';
import { configSchema } from './common/schema/config.schema.js';
import { validator } from './lib/validator.js';
import { CustomError } from './lib/customError.js';
import { errorHandler } from './lib/error.handler.js';
import { swaggerSpec, swaggerUi } from './common/config/swagger.config.js';

validator(configSchema, config);

const app = express();

app.use(cors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger JSON spec endpoint - no cache
app.get('/api-spec.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    res.json(swaggerSpec);
});

// Swagger UI with aggressive cache busting
app.use('/api-documentation', 
    (req, res, next) => {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        next();
    },
    swaggerUi.serve, 
    swaggerUi.setup(swaggerSpec, {
        explorer: true,
        customCss: '.swagger-ui .topbar { display: none }',
        customSiteTitle: "TransitHub API Documentation v2.0",
        swaggerOptions: {
            url: `/api-spec.json?t=${Date.now()}`,
            validatorUrl: null,
            displayRequestDuration: true
        }
    })
);

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'TransitHub API is running',
        timestamp: new Date().toISOString()
    });
});

app.use('/api/v1', modulesRouter);

app.use('*', (req, res) => {
    throw new CustomError(404, 'Route not found');
});

app.use(errorHandler);

const PORT = config.PORT || 7777;
app.listen(PORT, () => {
    console.log(`🚀 TransitHub API Server is running on port ${PORT}`);
    console.log(`📚 API Documentation: http://localhost:${PORT}/api-documentation`);
    console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
});