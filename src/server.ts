
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";
import e from "express";



let server : Server




const startServer = async () => {
    try {
        await mongoose.connect(envVars.DB_URL);
        console.log("Connected to the database successfully");

       server =  app.listen(envVars.PORT, () => {
            console.log(`Server is running on port ${envVars.PORT}`);
        })
    }catch (error) {
        console.error("Failed to connect to the database", error);
        process.exit(1);
    }
}

startServer();

// Unhandled Promise Rejection
process.on('unhandledRejection', (err) => {
  console.log(`😈 unahandledRejection is detected , shutting down ...`, err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});

// Uncaught Exception
process.on('uncaughtException', () => {
  console.log(`😈 uncaughtException is detected , shutting down ...`);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});


// signal Termination
process.on('SIGTERM', () => {
  console.log(`😈 SIGTERM signal received, shutting down ...`);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});


// sigInt
process.on('SIGINT', () => {
  console.log(`😈 SIGINT signal received, shutting down ...`);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});