const mongoose = require("mongoose");

const openAccountSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    middleName: String,
    lastName: { type: String, required: true },

    taxType: String,
    taxId: String,

    idType: String,
    idNumber: String,
    stateIssue: String,
    expirationDate: String,

    dateOfBirth: String,
    citizenship: String,

    email: { type: String, required: true },
    phone: String,

    address1: String,
    address2: String,
    city: String,
    state: String,
    zipCode: String,

    profession: String,

    agreeTerms: Boolean
  },
  { timestamps: true }
);

module.exports = mongoose.model("OpenAccount", openAccountSchema);
