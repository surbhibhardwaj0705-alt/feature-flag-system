import express from "express";
import {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature
} from "../controllers/featureFlagcontroller.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, createFeature);
router.get("/", auth,  getFeatures);
router.put("/:id", auth,  updateFeature);
router.delete("/:id", auth, deleteFeature);
router.post("/check",auth, checkFeature);

export default router;