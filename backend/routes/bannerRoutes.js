import express from "express";

import { isAdmin, requireSignIn } from "../middleware/authMiddleware.js";
import multer from "multer";
import shortid from "shortid";
import path from "path";
import { fileURLToPath } from "url";
import { createBannerController,   updateBannerController, getBannerController,deleteBannerController,getSingleBannerController } from "../controllers/bannerController.js";
//ES module fix
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(path.dirname(__dirname), "uploads/"));
  },
  filename: function (req, file, cb) {
    cb(null, shortid.generate() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

router.post(
  "/create-banner",
  requireSignIn,
  isAdmin,
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "productPicture" },
  ]),
  createBannerController
);


router.get("/get-banner",getBannerController);
router.delete("/delete-banner/:id", deleteBannerController);
router.get("/get-banner/:id", getSingleBannerController);
router.put(
  "/update-banner/:id",
  requireSignIn,isAdmin,
  upload.array("productPicture"),
  updateBannerController
);
export default router;
