const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createCaseStudy,
  getAllCaseStudies,
  getPublicCaseStudies,
  getSingleCaseStudy,
  updateCaseStudy,
  deleteCaseStudy,
} = require("../controller/caseStudyController");

// 1. Specific Static Routes First
router.get("/public", getPublicCaseStudies);
router.get("/", getAllCaseStudies);

// 2. Parameterized Routes Last to avoid catching "/" or "/public"
router.get("/:slug", getSingleCaseStudy);

// 3. Admin Actions
router.post("/", upload.single("image"), createCaseStudy);
router.put("/:id", upload.single("image"), updateCaseStudy);
router.delete("/:id", deleteCaseStudy);

module.exports = router;