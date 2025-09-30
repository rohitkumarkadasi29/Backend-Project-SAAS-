const { createLogger, format, transports } = require('winston');

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp(),
        format.json()
    ),
    transports: [
        new transports.File({ filename: 'analytics.log' }),
        new transports.Console()
    ]
});

const logEvent = (projectId, eventType) => {
    logger.info({
        projectId,
        eventType,
        message: `Event logged: ${eventType} for project ${projectId}`
    });
};

module.exports = {
    logEvent
};