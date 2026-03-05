const express = require("express");
const router = express.Router();
const OpenAccount = require("../model/OpenAccount");

router.post("/", async (req, res) => {
  try {
    const newAccount = await OpenAccount.create(req.body);
    res.status(201).json(newAccount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const accounts = await OpenAccount.find().sort({ createdAt: -1 });
    res.json(accounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  const account = await OpenAccount.findById(req.params.id);
  res.json(account);
});

router.delete("/:id", async (req, res) => {
  await OpenAccount.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

module.exports = router;
