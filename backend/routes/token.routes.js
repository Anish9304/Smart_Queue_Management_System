import express from "express";
import {
  bookToken,
  getQueueStatus,
  myToken
} from "../controllers/token.controllers.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/bookToken", authMiddleware, bookToken);
router.get("/queueStatus", authMiddleware, getQueueStatus);
router.get("/myToken", authMiddleware, myToken);

export default router;