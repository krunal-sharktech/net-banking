const Loan = require("../model/loanModel");

exports.getAll = async (req, res) => {
  try {
    const loans = await Loan.find().sort({ createdAt: -1 });
    res.json(loans);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching loans" });
  }
};


exports.getById = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    res.json(loan);
  } catch (error) {
    res.status(500).json({ message: "Error fetching loan" });
  }
};

exports.create = async (req, res) => {
  try {
    const newLoan = await Loan.create(req.body);
    res.status(201).json(newLoan);
  } catch (error) {
    res.status(500).json({ message: "Error creating loan" });
  }
};

exports.update = async (req, res) => {
  try {
    const updatedLoan = await Loan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedLoan);
  } catch (error) {
    res.status(500).json({ message: "Error updating loan" });
  }
};

exports.delete = async (req, res) => {
  try {
    await Loan.findByIdAndDelete(req.params.id);
    res.json({ message: "Loan deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting loan" });
  }
};
