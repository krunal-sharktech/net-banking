const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  siteName: { type: String, default: 'Torado Banking' },
  logo: { type: String },
  favicon: { type: String },
  email: { type: String },
  phone: { type: String },
  address: { type: String },
  social: {
    facebook: { type: String },
    twitter: { type: String },
    linkedin: { type: String },
    instagram: { type: String },
    youtube: { type: String }
  },
  footer: {
    copyright: { type: String },
    description: { type: String }
  }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
