import express from "express";
import cors from "cors";
import morgan from "morgan";

const app = express();
const PORT = process.env.PORT || 3000;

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

app.listen(PORT, (error) => {
  error
    ? console.log(error)
    : console.log("Server us running at http://localhost:" + PORT);
});
