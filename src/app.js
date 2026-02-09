import express from "express";
import router from "./router/index.js";
import User from './models/user.js';

const app = express();

app.use(express.json());
app.use('/api', router);

export default app; 