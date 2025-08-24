const express = require("express");
const morgan = require("morgan");
// const rateLimit = require("express-rate-limit");
// const helmet = require("helmet");
// const mongoSanitize = require("express-mongo-sanitize");
// const xss = require("xss-clean");
// const hpp = require("hpp");

let ticketRouter = require("./routes/ticketRoutes");
let userRouter = require("./routes/userRoutes");
let gameRouter = require("./routes/gameRoutes");

let AppError = require("./utils/appError");
let globalErrorHandler = require("./utils/globalErrorHandler");



const app = express();
if (process.env.NODE_ENV === "development") {app.use(morgan("dev"));}

//# Serve static files
// app.use(express.static(`${__dirname}/public`));

//# Set view engine to pug
app.set("view engine", "pug");
app.set("views", `${__dirname}/views`);




//# Set security HTTP headers
// app.use(helmet());



//# Rate limiting
// let limiter = rateLimit({
//     max: 100,
//     windowMs: 60 * 60 * 1000,
//     message: "Too many requests from this IP, please try again in an hour"
// })
// app.use("/api", limiter)


//# Data Size Limiting
app.use(express.json( {limit: "10kb"} ));



//# Data sanitization against NoSQL query injection
// app.use(mongoSanitize());



//# Data sanitization against XSS
// app.use(xss());



//# Prevent parameter pollution
// app.use(hpp({
//     whitelist: [
//         "duration", 
//         "ratingsQuantity", 
//         "ratingsAverage", 
//         "maxGroupSize", 
//         "difficulty", 
//         "price"
//     ]
// }));












app.use("/api/v1/tickets", ticketRouter)
app.use("/api/v1/users", userRouter)
app.use("/api/v1/games", gameRouter)



app.all("*", (request, response, next) => {
    next(new AppError(`Cannot find ${request.originalUrl} on this server`, 404));
})

app.use(globalErrorHandler)






module.exports = app;