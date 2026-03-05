const mongoose = require("mongoose");

const loanSchema = new mongoose.Schema({
  firstName: String,
  dateOfBirth: String,
  phone: String,
  email: String,
  maritalStatus: String,
  homeAddress: String,
  city: String,
  postalCode: String,
  profession: String,
  organizationName: String,
  monthlyIncome: Number,
  desiredAmount: Number,
  loanTenure: String,
  existingEmi: Number
}, { timestamps: true });

module.exports = mongoose.model("Loan", loanSchema);
