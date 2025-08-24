const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const mongoose = require("mongoose");



// process.on("uncaughtException", (error) => {
//     console.log(`UNCAUGHT EXCEPTION: ${error.name}, ${error.message}! Shutting down...`)
//     process.exit(1);

// })



const app = require("./app");



const DB = process.env.CLUSTER
  .replace("<DATABASE>", process.env.DATABASE)
  .replace("<DATABASE_PASSWORD>", process.env.DATABASE_PASSWORD);

  
mongoose
  .connect(DB)
  .then((connection) => {
    console.log(`DB connection successful!`);
  });



const port = process.env.PORT || 8000;

let server = app.listen(port, () => {
    console.log(`App running on port ${port}...`);
})






process.on("unhandledRejection", (error) => {
    console.log(`UNHANDLED REJECTION: ${error.name}, ${error.message}! Shutting down...`)
    server.close(() => {
        process.exit(1);
    })
})



