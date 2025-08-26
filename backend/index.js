import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./db/mongodb.js";
import router from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";
import tweetrouter from "./routes/tweetRouter.js";
import cors from "cors";

dotenv.config({
  path: "./.env",
});

const app = express();
connectDb();

//middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

const corsoption = {
  origin: "http://localhost:5173",
  cresentials: true,
};
app.use(cors(corsoption));

//routes
app.use("/api/v1/user", router);
app.use("/api/v1/tweet", tweetrouter);

app.get("/home", (req, res) => {
  res.status(200).json({
    massage: "coming from backend",
  });
});

app.listen(process.env.PORT, () => {
  console.log("server is rinning on", process.env.PORT);
});
