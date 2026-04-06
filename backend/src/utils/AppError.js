class AppError extends Error {
    constructor(message, statusCode) {
        super(message);

        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true; // Distinguish between operational errors and bugs

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;
