const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const AppError = require('./utils/AppError');
const globalErrorHandler = require('./middlewares/globalErrorHandler');
const logger = require('./config/logger');

const authRoutes = require('./routes/v1/authRoutes');
const recordRoutes = require('./routes/v1/recordRoutes');
const dashboardRoutes = require('./routes/v1/dashboardRoutes');
const userRoutes = require('./routes/v1/userRoutes');
const setupSwagger = require('./config/swagger');

const app = express();

// Initialize API Documentation
setupSwagger(app);

// Set security HTTP headers
app.use(helmet());

// Enable CORS
app.use(cors({ origin: true, credentials: true }));

// Limit requests from same API
const limiter = rateLimit({
    max: 100,
    windowMs: 60 * 60 * 1000,
    message: 'Too many requests from this IP, please try again in an hour!'
});
app.use('/api', limiter);

// Body parser, reading data from body into req.body
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

// Request Logging
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.originalUrl}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    res.status(200).send('API is running. Please navigate to /api/v1');
});

app.get('/api/v1', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Welcome to the Finance Data Processing API v1.0' });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/records', recordRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/users', userRoutes);

app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(globalErrorHandler);

module.exports = app;
