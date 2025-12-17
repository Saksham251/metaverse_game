import express from "express";
import { router } from "./routes/v1";
const app = express();
app.use(express.json());

app.use("/api/v1",router);

console.log("HTTP Server running on port", process.env.PORT || 3000);
app.listen(process.env.PORT || 3000);