const express = require("express");
const router = express.Router();
const controller = require("../controller/creditCardController");
const upload = require("../middleware/upload");

// GET
router.get("/", controller.getAll);
router.get("/slug/:slug", controller.getBySlug);

// CREATE with image upload
router.post("/", upload.single("image"), controller.create);

// UPDATE with image upload
router.put("/:id", upload.single("image"), controller.update);

// DELETE
router.delete("/:id", controller.delete);

module.exports = router;
