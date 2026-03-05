const mongoose = require("mongoose");

const cardApplicationSchema = new mongoose.Schema(
  {
    firstName: String,
    middleName: String,
    lastName: String,
    dateOfBirth: String,
    taxId: String,
    isCitizen: String,
    address1: String,
    address2: String,
    zipCode: String,
    city: String,
    province: String,
    email: String,
    phone: String,
    employmentStatus: String,
    annualIncome: String,
    monthlyPayment: String,
    bankAccount: String,
    agreeTerms: Boolean,
    agreePolicy: Boolean
  },
  { timestamps: true }
);

module.exports = mongoose.model("CardApplication", cardApplicationSchema);
