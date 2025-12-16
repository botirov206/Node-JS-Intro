import express from "express";
import { randomStudent } from "../Controllers/random.js";

const router = express.Router();

router.get("/randomStudent", randomStudent);

export default router;
