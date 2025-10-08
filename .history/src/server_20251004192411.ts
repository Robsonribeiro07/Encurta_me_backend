import express from "express";
import env from "node-env-file";
env(".env");
import cors from "cors";
const app = express();
app.use(cors());

app.listen();
