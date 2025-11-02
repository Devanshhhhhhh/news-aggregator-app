import rateLimit from "express-rate-limit";

export const newsApiLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 10,
    message: "You are making too many requests. Please try again later."
});