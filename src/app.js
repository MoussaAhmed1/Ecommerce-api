import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import CategoryRouter from "./modules/categories/category.routes.js";

const app = express();
app.use(cors());
app.use(morgan("dev"));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running",
  });
});

app.use("/api/v1/categories", CategoryRouter);

export default app;