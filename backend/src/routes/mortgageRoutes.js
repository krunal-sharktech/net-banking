const express = require("express");
const router = express.Router();
const MortgageApplication = require("../model/MortgageApplication");

router.post("/", async (req, res) => {
  const data = await MortgageApplication.create(req.body);
  res.json(data);
});

router.get("/", async (req, res) => {
  const data = await MortgageApplication.find();
  res.json(data);
});

router.delete("/:id", async (req, res) => {
  await MortgageApplication.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
