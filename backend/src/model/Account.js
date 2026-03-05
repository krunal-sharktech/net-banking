const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  accountType: { type: String, required: true },
  image: { type: String },
  minBalance: { type: Number, default: 0 },
  interestRate: { type: String },
  features: [{ type: String }],
  benefits: [{ type: String }],
  description: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Account', accountSchema);
