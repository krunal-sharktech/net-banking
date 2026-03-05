const mongoose = require("mongoose");

const mortgageSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    dob: { type: String, required: true },
    ssn: { type: String, required: true },
    maritalStatus: { type: String, required: true },
    homeAddress: { type: String, required: true },
    unit: String,
    city: { type: String, required: true },
    province: { type: String, required: true },
    postalCode: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    annualIncome: { type: String, required: true },
    downPayment: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("MortgageApplication", mortgageSchema);
