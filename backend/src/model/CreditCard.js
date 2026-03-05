const mongoose = require('mongoose');

const creditCardSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  cardType: { type: String, required: true },
  image: { type: String },
  annualFee: { type: Number, default: 0 },
  interestRate: { type: String },
   isFeatured: {
      type: Boolean,
      default: false},
  creditLimit: { type: String },
  rewards: { type: String },
  benefits: [{ type: String }],
  eligibility: [{ type: String }],
  description: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('CreditCard', creditCardSchema);
