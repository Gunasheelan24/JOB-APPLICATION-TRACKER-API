import "dotenv/config";
import dataSource from "./config/database";
import express, { type Express } from "express";

const port = Number(process.env.NODE_PORT);
const app = express();

async function startServer() {
  try {
    await dataSource.initialize();

    if (dataSource.isInitialized) {
      console.log("Server Connected To Database");
    }
    app.listen(port, () => {
      console.log(`Server Started Successfully`);
    });
  } catch (error) {
    console.log(`Failed To Start Server ${error}`);
    process.exit(1);
  }
}

startServer();
