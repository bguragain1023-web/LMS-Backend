import express from "express";
import cors from "cors";
import morgan from "morgan";
import { dbConnect } from "./config/dbConfig.js";

const app = express();
const PORT = process.env.PORT || 3000;

// connect database

dbConnect()
  .then(() => {
    app.listen(PORT, (error) => {
      error
        ? console.log(error)
        : console.log("Server us running at http://localhost:" + PORT);
    });
  })
  .catch((error) => console.log(error));

//middlewares
app.use(cors);
app.use(morgan("dev"));
app.use(express.json);

//server status
app.get("/", (req, res) => {
  res.json({
    message: "server is live ",
  });
});
