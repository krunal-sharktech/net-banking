const express = require("express");
const router = express.Router();

const {
  createCardApplication,
  getCardApplications,
  deleteCardApplication
} = require("../controller/cardApplicationController");

router.post("/", createCardApplication);
router.get("/", getCardApplications);
router.delete("/:id", deleteCardApplication);

module.exports = router;
