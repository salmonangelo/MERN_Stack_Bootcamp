const error_handler = (err, req, res, next) => {
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: `Invalid ${err.path}: ${err.value}`
        });
    }

    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((val) => val.message);
        return res.status(400).json({
            success: false,
            message: messages.join(", ")
        });
    }

    const requestedStatusCode = err.statusCode || err.status;
    const statusCode = Number.isInteger(requestedStatusCode) &&
        requestedStatusCode >= 400 &&
        requestedStatusCode <= 599
        ? requestedStatusCode
        : 500;

    if (statusCode === 500) {
        console.error(err);
    }

    return res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? "internal server error." : err.message
    });
};

module.exports = { error_handler };
