import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import CategoryRouter from "./modules/categories/category.routes.js";
import { ApiError } from "./utils/apiError.js";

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

app.use((req, res, next) => {
  next(
    new ApiError(
      `Can't find ${req.originalUrl} on this server!`,
      404
    )
  );
});

// @desc Global Error Handling Middleware
app.use((err, req, res,next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });

});
export default app;